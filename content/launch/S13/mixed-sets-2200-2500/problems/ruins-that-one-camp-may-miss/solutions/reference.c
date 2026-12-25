#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOST 30005
#define LEVELS 18

static int n, number[MOST], parent[MOST], depth[MOST], top[MOST];
/* node n + v is the middle of the tunnel above ruin v; distances count half tunnels */
static int head[2 * MOST], after[4 * MOST], to[4 * MOST], links;
static int gone[2 * MOST], weight[2 * MOST], line[2 * MOST], from[2 * MOST], away[2 * MOST], line_size;
/* for each node, one entry for each centre whose piece holds it: two count lists and the distance */
static int *all_of[LEVELS][2 * MOST], *branch_of[LEVELS][2 * MOST], dist_of[LEVELS][2 * MOST], held[2 * MOST];

static void join(int u, int v) {
    to[links] = v;
    after[links] = head[u];
    head[u] = links++;
    to[links] = u;
    after[links] = head[v];
    head[v] = links++;
}

static void spread(int start, int back, int dist) {
    line_size = 1;
    line[0] = start;
    from[0] = back;
    away[0] = dist;
    for (int h = 0; h < line_size; h++) {
        for (int e = head[line[h]]; e >= 0; e = after[e]) {
            int v = to[e];
            if (v == from[h] || gone[v]) continue;
            line[line_size] = v;
            from[line_size] = line[h];
            away[line_size++] = away[h] + 1;
        }
    }
}

static void note(int u, int* all, int* branch, int dist) {
    all_of[held[u]][u] = all;
    branch_of[held[u]][u] = branch;
    dist_of[held[u]++][u] = dist;
}

static void give(int v, int a, int now) {
    number[v] = now;
    parent[now] = a;
    depth[now] = depth[a] + 1;
    top[now] = now == a + 1 ? top[a] : now;
}

static void prepare(const int* u, const int* v) {
    static int order[MOST], up[MOST], size[MOST], todo[2 * MOST];
    memset(head, -1, sizeof head);
    for (int i = 0; i < n - 1; i++) join(u[i], v[i]);
    int tail = 1, waiting = 1;
    order[0] = 1;
    for (int h = 0; h < n; h++) {
        size[order[h]] = 1;
        for (int e = head[order[h]]; e >= 0; e = after[e]) {
            if (to[e] == up[order[h]]) continue;
            up[to[e]] = order[h];
            order[tail++] = to[e];
        }
    }
    for (int h = n - 1; h > 0; h--) size[up[order[h]]] += size[order[h]];
    /* new numbers in a walk that takes the largest child first: a heavy path has numbers in a row */
    for (int h = 0; h < n; h++) {
        int x = order[h], now = number[x] + 1, heavy = 0;
        for (int e = head[x]; e >= 0; e = after[e]) {
            if (to[e] != up[x] && (heavy == 0 || size[to[e]] > size[heavy])) heavy = to[e];
        }
        if (heavy) {
            give(heavy, number[x], now);
            now += size[heavy];
        }
        for (int e = head[x]; e >= 0; e = after[e]) {
            if (to[e] == up[x] || to[e] == heavy) continue;
            give(to[e], number[x], now);
            now += size[to[e]];
        }
    }
    memset(head, -1, sizeof head);
    links = 0;
    for (int x = 1; x < n; x++) {
        join(x, n + x);
        join(parent[x], n + x);
    }
    todo[0] = 0;
    while (waiting) {
        spread(todo[--waiting], -1, 0);
        int centre = line[0];
        for (int h = 0; h < line_size; h++) weight[line[h]] = 1;
        for (int h = line_size - 1; h >= 0; h--) {
            if (2 * weight[line[h]] >= line_size) {
                centre = line[h];
                break;
            }
            weight[from[h]] += weight[line[h]];
        }
        /* a count list has its length in place 0 and the count of distance d in place d + 1 */
        int longest = 1;
        int* all = (int*)calloc(line_size + 2, sizeof(int));
        all[1] = centre < n;
        note(centre, all, NULL, 0);
        gone[centre] = 1;
        for (int e = head[centre]; e >= 0; e = after[e]) {
            if (gone[to[e]]) continue;
            todo[waiting++] = to[e];
            spread(to[e], centre, 1);
            int size_here = away[line_size - 1] + 1;
            int* branch = (int*)calloc(size_here + 1, sizeof(int));
            branch[0] = size_here;
            for (int h = 0; h < line_size; h++) {
                branch[away[h] + 1] += line[h] < n;
                note(line[h], all, branch, away[h]);
            }
            for (int d = 1; d <= size_here; d++) all[d] += branch[d];
            for (int d = 2; d <= size_here; d++) branch[d] += branch[d - 1];
            if (size_here > longest) longest = size_here;
        }
        all[0] = longest;
        for (int d = 2; d <= longest; d++) all[d] += all[d - 1];
    }
}

/* how many ruins are at most far half tunnels from node u */
static int within(int u, int far) {
    int found = 0;
    for (int l = 0; l < held[u]; l++) {
        int rest = far - dist_of[l][u] + 1;
        if (rest <= 0) continue;
        const int *all = all_of[l][u], *branch = branch_of[l][u];
        found += all[rest < all[0] ? rest : all[0]];
        if (branch) found -= branch[rest < branch[0] ? rest : branch[0]];
    }
    return found;
}

static int meet(int u, int v) {
    while (top[u] != top[v]) {
        if (top[u] > top[v]) u = parent[top[u]];
        else v = parent[top[v]];
    }
    return u < v ? u : v;
}

/* the node `half` half tunnels above ruin v */
static int climb(int v, int half) {
    int steps = half / 2;
    while (v - top[v] < steps) {
        steps -= v - top[v] + 1;
        v = parent[top[v]];
    }
    return v - steps + (half % 2 ? n : 0);
}

/* a neighbourhood: centre and reach in half tunnels; reach -1: nothing */
typedef struct {
    int centre, reach;
} Part;

static Part common(Part a, Part b) {
    Part nothing = {0, -1}, out;
    if (a.reach < 0 || b.reach < 0) return nothing;
    int half_a = a.centre >= n, half_b = b.centre >= n, u = a.centre - half_a * n, v = b.centre - half_b * n;
    int deep_a = 2 * depth[u] - half_a, deep_b = 2 * depth[v] - half_b, high = 2 * depth[meet(u, v)];
    if (deep_a < high) high = deep_a;
    if (deep_b < high) high = deep_b;
    int gap = deep_a + deep_b - 2 * high;
    if (gap > a.reach + b.reach) return nothing;
    if (a.reach >= gap + b.reach) return b;
    if (b.reach >= gap + a.reach) return a;
    int steps = (gap + a.reach - b.reach) / 2; /* from a towards b */
    out.centre = steps <= deep_a - high ? climb(u, steps + half_a) : climb(v, gap - steps + half_b);
    out.reach = (a.reach + b.reach - gap) / 2;
    return out;
}

/* Tunnel i joins u[i] and v[i]. Night i has the camps camp[j] with reach[j] for j = start[i] .. start[i + 1] - 1. */
void safe_ruins(int size, const int* u, const int* v, int q, const int* start, const int* camp, const int* reach, long long* answers) {
    n = size;
    prepare(u, v);
    Part all = {0, 4 * n};
    Part* after = (Part*)malloc((start[q] + 2) * sizeof(Part)); /* after[i]: common part of the camps i, i + 1, ... */
    for (int night = 0; night < q; night++) {
        int first = start[night], k = start[night + 1] - first;
        after[k] = all;
        for (int i = k - 1; i > 0; i--) {
            Part here = {number[camp[first + i]], 2 * reach[first + i]};
            after[i] = common(here, after[i + 1]);
        }
        Part before = all;
        long long found = 0;
        for (int i = 0; i < k; i++) {
            Part here = {number[camp[first + i]], 2 * reach[first + i]}, rest = common(before, after[i + 1]);
            found += within(rest.centre, rest.reach);
            before = common(before, here);
        }
        answers[night] = found - (long long)(k - 1) * within(before.centre, before.reach);
    }
    free(after);
}

int main(void) {
    int size, q, total = 0;
    if (scanf("%d %d", &size, &q) != 2) return 0;
    int* u = (int*)malloc(size * sizeof(int));
    int* v = (int*)malloc(size * sizeof(int));
    for (int i = 0; i < size - 1; i++) scanf("%d %d", &u[i], &v[i]);
    int* start = (int*)calloc(q + 1, sizeof(int));
    int* camp = (int*)malloc(30005 * sizeof(int));
    int* reach = (int*)malloc(30005 * sizeof(int));
    long long* answers = (long long*)calloc(q, sizeof(long long));
    for (int i = 0; i < q; i++) {
        int k;
        scanf("%d", &k);
        for (int j = 0; j < k; j++, total++) scanf("%d %d", &camp[total], &reach[total]);
        start[i + 1] = total;
    }
    safe_ruins(size, u, v, q, start, camp, reach, answers);
    for (int i = 0; i < q; i++) printf("%lld\n", answers[i]);
    return 0;
}
