#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int parent_of[30001], depth_of[30001], head_of[30001];

static void build(int n, const int* u, const int* v) {
    static int start[30003], near[60005], order[30001], weight[30001], heavy[30001];
    for (int i = 0; i < n - 1; i++) {
        start[u[i]]++;
        start[v[i]]++;
    }
    for (int i = 1; i <= n + 1; i++) start[i] += start[i - 1];
    for (int i = 0; i < n - 1; i++) {
        near[--start[u[i]]] = v[i];
        near[--start[v[i]]] = u[i];
    }
    order[0] = 1;
    int size = 1;
    for (int k = 0; k < size; k++) {
        int x = order[k];
        for (int e = start[x]; e < start[x + 1]; e++) {
            int y = near[e];
            if (y == parent_of[x]) continue;
            parent_of[y] = x;
            depth_of[y] = depth_of[x] + 1;
            order[size++] = y;
        }
    }
    for (int k = n - 1; k >= 0; k--) {
        int x = order[k], p = parent_of[x];
        weight[x]++;
        if (p == 0) continue;
        weight[p] += weight[x];
        if (heavy[p] == 0 || weight[x] > weight[heavy[p]]) heavy[p] = x;
    }
    head_of[1] = 1;
    for (int k = 1; k < n; k++) {
        int x = order[k];
        head_of[x] = heavy[parent_of[x]] == x ? head_of[parent_of[x]] : x;
    }
}

static int lca_of(int u, int v) {
    while (head_of[u] != head_of[v]) {
        if (depth_of[head_of[u]] < depth_of[head_of[v]]) {
            int t = u;
            u = v;
            v = t;
        }
        u = parent_of[head_of[u]];
    }
    return depth_of[u] < depth_of[v] ? u : v;
}

static int dist_of(int u, int v) {
    return depth_of[u] + depth_of[v] - 2 * depth_of[lca_of(u, v)];
}

/* corridor i joins u[i] and v[i]; stories holds s1, a, b, s2, c, d for each story. Fills out[0..q-1]. */
void first_meetings(int n, const int* u, const int* v, int q, const int* stories, long long* out) {
    build(n, u, v);
    for (int i = 0; i < q; i++) {
        const int* s = stories + 6 * i;
        int a = s[1], b = s[2], c = s[4], d = s[5];
        int first = dist_of(a, b), second = dist_of(c, d);
        int candidates[4] = {lca_of(a, c), lca_of(a, d), lca_of(b, c), lca_of(b, d)};
        int common[4], total = 0;
        for (int k = 0; k < 4; k++) {
            int x = candidates[k];
            if (dist_of(a, x) + dist_of(x, b) == first && dist_of(c, x) + dist_of(x, d) == second) common[total++] = x;
        }
        long long answer = -1;
        if (total > 0) {
            int length = -1, x = 0, y = 0;
            for (int p = 0; p < total; p++)
                for (int r = 0; r < total; r++)
                    if (dist_of(common[p], common[r]) > length) {
                        length = dist_of(common[p], common[r]);
                        x = common[p];
                        y = common[r];
                    }
            if (dist_of(a, x) > dist_of(a, y)) {
                int t = x;
                x = y;
                y = t;
            }
            long long thief = (long long)s[0] + dist_of(a, x);
            if (dist_of(c, x) <= dist_of(c, y)) {
                if (thief == (long long)s[3] + dist_of(c, x)) answer = 2 * thief;
            } else {
                long long guard = (long long)s[3] + dist_of(c, y);
                if (llabs(thief - guard) <= length) answer = thief + guard + length;
            }
        }
        out[i] = answer;
    }
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* u = (int*)malloc(sizeof(int) * n);
    int* v = (int*)malloc(sizeof(int) * n);
    for (int i = 0; i < n - 1; i++) scanf("%d %d", &u[i], &v[i]);
    int* stories = (int*)malloc(sizeof(int) * 6 * q);
    for (int i = 0; i < 6 * q; i++) scanf("%d", &stories[i]);
    long long* out = (long long*)malloc(sizeof(long long) * q);
    first_meetings(n, u, v, q, stories, out);
    for (int i = 0; i < q; i++) printf("%lld\n", out[i]);
    return 0;
}
