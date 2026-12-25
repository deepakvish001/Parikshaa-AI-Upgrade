#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int n_all, order[50005], up[50005], sz[50005], tin[50005], depth[50005], top_of[50005];
static int tree[50005], mark[50005], length[50005], room[50005], *places[50005];
static int lower(const int *list, int len, int value) {
    int low = 0, high = len;
    while (low < high) {
        int mid = (low + high) / 2;
        if (list[mid] < value) low = mid + 1;
        else high = mid;
    }
    return low;
}
static void insert(int kind, int value) {
    if (length[kind] == room[kind]) {
        room[kind] = 2 * room[kind] + 2;
        places[kind] = (int *)realloc(places[kind], room[kind] * sizeof(int));
    }
    int at = lower(places[kind], length[kind], value);
    memmove(places[kind] + at + 1, places[kind] + at, (length[kind] - at) * sizeof(int));
    places[kind][at] = value;
    length[kind]++;
}
static int lca(int a, int b) {
    while (top_of[a] != top_of[b]) {
        if (depth[top_of[a]] < depth[top_of[b]]) {
            int t = a;
            a = b;
            b = t;
        }
        a = up[top_of[a]];
    }
    return depth[a] < depth[b] ? a : b;
}
static void add(int i, int value) {
    for (; i <= n_all; i += i & -i) tree[i] += value;
}
static int total(int i) {
    int result = 0;
    for (; i > 0; i &= i - 1) result += tree[i];
    return result;
}
static void place(int kind) {
    int now = length[kind] == 0 ? 0 : tin[lca(order[places[kind][0] - 1], order[places[kind][length[kind] - 1] - 1])];
    if (now != mark[kind]) {
        if (mark[kind]) add(mark[kind], -1);
        if (now) add(now, 1);
        mark[kind] = now;
    }
}

/* Event i is {type, v, c}. herb is changed in place. Write the type 2 counts into out and return how many. */
int local_herbs(int n, const int *parent, int *herb, int q, const int (*events)[3], int *out) {
    static int first[50005], nxt[50005], heavy[50005], stack[50005];
    n_all = n;
    for (int v = 2; v <= n; v++) {
        nxt[v] = first[parent[v]];
        first[parent[v]] = v;
        up[v] = parent[v];
    }
    int top = 0, len = 0;
    stack[top++] = 1;
    while (top > 0) {
        int v = stack[--top];
        order[len++] = v;
        sz[v] = 1;
        for (int c = first[v]; c != 0; c = nxt[c]) stack[top++] = c;
    }
    for (int i = n - 1; i > 0; i--) {
        int v = order[i], p = up[v];
        sz[p] += sz[v];
        if (!heavy[p] || sz[v] > sz[heavy[p]]) heavy[p] = v;
    }
    for (int i = 0; i < n; i++) {
        int v = order[i];
        tin[v] = i + 1;
        top_of[v] = 1;
        if (v > 1) {
            depth[v] = depth[up[v]] + 1;
            top_of[v] = heavy[up[v]] == v ? top_of[up[v]] : v;
        }
        insert(herb[v], i + 1);
    }
    for (int kind = 1; kind <= n; kind++)
        if (length[kind]) place(kind);
    int count = 0;
    for (int i = 0; i < q; i++) {
        int v = events[i][1], c = events[i][2];
        if (events[i][0] == 1) {
            int old = herb[v];
            int at = lower(places[old], length[old], tin[v]);
            memmove(places[old] + at, places[old] + at + 1, (length[old] - at - 1) * sizeof(int));
            length[old]--;
            insert(c, tin[v]);
            herb[v] = c;
            place(old);
            place(c);
        } else {
            out[count++] = total(tin[v] + sz[v] - 1) - total(tin[v] - 1);
        }
    }
    return count;
}

int main(void) {
    static int parent[50005], herb[50005], events[40005][3], out[40005];
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int v = 2; v <= n; v++) if (scanf("%d", &parent[v]) != 1) return 0;
    for (int v = 1; v <= n; v++) if (scanf("%d", &herb[v]) != 1) return 0;
    for (int i = 0; i < q; i++) {
        if (scanf("%d %d", &events[i][0], &events[i][1]) != 2) return 0;
        if (events[i][0] == 1 && scanf("%d", &events[i][2]) != 1) return 0;
    }
    int count = local_herbs(n, parent, herb, q, (const int (*)[3])events, out);
    for (int i = 0; i < count; i++) printf("%d\n", out[i]);
    return 0;
}
