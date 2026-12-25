#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int u, v, length;
} Tunnel;
typedef struct {
    int u, v, from, to;
} Moving;
typedef struct {
    int t, a, b;
} Ask;

static int find_top(int* group, int x) {
    while (group[x] != x) {
        group[x] = group[group[x]];
        x = group[x];
    }
    return x;
}

static int* filled(int many, int value) {
    int* out = (int*)malloc((many + 1) * sizeof(int));
    for (int i = 0; i <= many; i++) out[i] = value;
    return out;
}

/* A stretch [l, r) of events, a forest of lasting tunnels on `size` places, the tunnels that change inside
   and the questions inside. Returns the place after the last answer written. */
static int* solve(int l, int r, int size, const Tunnel* forest, int trees, const Moving* moving, int moves,
                  const Ask* asked, int questions, int* answers) {
    if (questions == 0) return answers;
    Tunnel* lasting = (Tunnel*)malloc((trees + moves + 1) * sizeof(Tunnel));
    Moving* rest = (Moving*)malloc((moves + 1) * sizeof(Moving));
    Ask* asks = (Ask*)malloc(questions * sizeof(Ask));
    int edges = trees, left = 0;
    if (trees > 0) memcpy(lasting, forest, trees * sizeof(Tunnel));
    memcpy(asks, asked, questions * sizeof(Ask));
    for (int k = 0; k < moves; k++) {
        if (moving[k].from <= l && moving[k].to >= r) lasting[edges++] = (Tunnel){moving[k].u, moving[k].v, 1};
        else rest[left++] = moving[k];
    }
    /* 1. a spanning forest of the lasting tunnels */
    int *start = filled(size + 2, 0), *near = filled(2 * edges, 0);
    for (int i = 0; i < edges; i++) {
        start[lasting[i].u + 2]++;
        start[lasting[i].v + 2]++;
    }
    for (int x = 2; x <= size + 1; x++) start[x] += start[x - 1];
    for (int i = 0; i < edges; i++) {
        near[start[lasting[i].u + 1]++] = i;
        near[start[lasting[i].v + 1]++] = i;
    }
    int *up = filled(size, -1), *up_length = filled(size, 0), *depth = filled(size, -1), *order = filled(size, 0);
    char* in_forest = (char*)calloc(edges + 1, 1);
    char* keep = (char*)calloc(size + 1, 1);
    int tail = 0;
    for (int root = 0; root < size; root++) {
        if (depth[root] >= 0) continue;
        depth[root] = 0;
        int head = tail;
        order[tail++] = root;
        while (head < tail) {
            int u = order[head++];
            for (int k = start[u]; k < start[u + 1]; k++) {
                int i = near[k], v = lasting[i].u ^ lasting[i].v ^ u;
                if (depth[v] >= 0) continue;
                depth[v] = depth[u] + 1;
                up[v] = u;
                up_length[v] = lasting[i].length;
                in_forest[i] = 1;
                order[tail++] = v;
            }
        }
    }
    /* 2. every other tunnel closes a ring: glue the ring into its highest place */
    int* group = filled(size, 0);
    for (int x = 0; x < size; x++) group[x] = x;
    for (int i = 0; i < edges; i++) {
        if (in_forest[i]) continue;
        int u = find_top(group, lasting[i].u), v = find_top(group, lasting[i].v);
        while (u != v) {
            if (depth[u] < depth[v]) {
                int swap = u;
                u = v;
                v = swap;
            }
            group[u] = find_top(group, up[u]);
            u = group[u];
        }
    }
    /* 3. keep the named places and the forks between them, and turn chains into one long tunnel */
    for (int k = 0; k < left; k++) {
        rest[k].u = find_top(group, rest[k].u);
        rest[k].v = find_top(group, rest[k].v);
        keep[rest[k].u] = keep[rest[k].v] = 1;
    }
    for (int k = 0; k < questions; k++) {
        asks[k].a = find_top(group, asks[k].a);
        asks[k].b = find_top(group, asks[k].b);
        keep[asks[k].a] = keep[asks[k].b] = 1;
    }
    int *hang = filled(size, -1), *hang_length = filled(size, 0);
    Tunnel* thin = (Tunnel*)malloc((size + 1) * sizeof(Tunnel));
    int slim = 0;
    for (int k = size - 1; k >= 0; k--) {
        int x = order[k];
        if (group[x] != x || up[x] < 0) continue;
        if (!keep[x] && hang[x] < 0) continue;
        int y = keep[x] ? x : hang[x];
        int length = up_length[x] + (keep[x] ? 0 : hang_length[x]);
        int p = find_top(group, up[x]);
        if (!keep[p]) {
            if (hang[p] < 0) {
                hang[p] = y;
                hang_length[p] = length;
                continue;
            }
            keep[p] = 1;
            thin[slim++] = (Tunnel){p, hang[p], hang_length[p]};
        }
        thin[slim++] = (Tunnel){p, y, length};
    }
    if (r - l == 1) {
        int answer = 0;
        for (int k = 0; k < slim; k++) answer += thin[k].length;
        if (slim == 0 && asks[0].a != asks[0].b) answer = -1;
        *answers++ = answer;
    } else {
        int *name = filled(size, 0), many = 0, mid = (l + r) / 2, s = 0, e = 0, cut = 0;
        for (int x = 0; x < size; x++)
            if (keep[x]) name[x] = many++;
        for (int k = 0; k < slim; k++) {
            thin[k].u = name[thin[k].u];
            thin[k].v = name[thin[k].v];
        }
        Moving* early = (Moving*)malloc((left + 1) * sizeof(Moving));
        Moving* late = (Moving*)malloc((left + 1) * sizeof(Moving));
        for (int k = 0; k < left; k++) {
            Moving now = {name[rest[k].u], name[rest[k].v], rest[k].from, rest[k].to};
            if (now.from < mid) early[s++] = now;
            if (now.to > mid) late[e++] = now;
        }
        for (int k = 0; k < questions; k++) {
            asks[k].a = name[asks[k].a];
            asks[k].b = name[asks[k].b];
            if (asks[k].t < mid) cut = k + 1;
        }
        answers = solve(l, mid, many, thin, slim, early, s, asks, cut, answers);
        answers = solve(mid, r, many, thin, slim, late, e, asks + cut, questions - cut, answers);
        free(name);
        free(early);
        free(late);
    }
    free(lasting);
    free(rest);
    free(asks);
    free(start);
    free(near);
    free(up);
    free(up_length);
    free(depth);
    free(order);
    free(in_forest);
    free(keep);
    free(group);
    free(hang);
    free(hang_length);
    free(thin);
    return answers;
}

/* Tunnel i joins a[i] and b[i]. Event t is kind[t] with x[t], y[t] (y is 0 for kind 2).
   Fills answers and returns how many there are. */
int weak_tunnels(int n, int m, const int* a, const int* b, int q, const int* kind, const int* x, const int* y,
                 int* answers) {
    Moving* life = (Moving*)malloc((m + q) * sizeof(Moving));
    Ask* asks = (Ask*)malloc(q * sizeof(Ask));
    int made = 0, questions = 0;
    for (int i = 0; i < m; i++) life[made++] = (Moving){a[i], b[i], 0, q};
    for (int t = 0; t < q; t++) {
        if (kind[t] == 1) life[made++] = (Moving){x[t], y[t], t, q};
        else if (kind[t] == 2) life[x[t] - 1].to = t;
        else asks[questions++] = (Ask){t, x[t], y[t]};
    }
    int* end = solve(0, q, n + 1, NULL, 0, life, made, asks, questions, answers);
    free(life);
    free(asks);
    return (int)(end - answers);
}

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    int* a = (int*)malloc((m + 1) * sizeof(int));
    int* b = (int*)malloc((m + 1) * sizeof(int));
    int* kind = (int*)malloc(q * sizeof(int));
    int* x = (int*)malloc(q * sizeof(int));
    int* y = (int*)calloc(q, sizeof(int));
    int* answers = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    for (int t = 0; t < q; t++) {
        scanf("%d %d", &kind[t], &x[t]);
        if (kind[t] != 2) scanf("%d", &y[t]);
    }
    int many = weak_tunnels(n, m, a, b, q, kind, x, y, answers);
    for (int k = 0; k < many; k++) printf("%d\n", answers[k]);
    free(a);
    free(b);
    free(kind);
    free(x);
    free(y);
    free(answers);
    return 0;
}
