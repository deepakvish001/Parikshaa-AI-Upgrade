#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* x, const void* y) {
    long long a = *(const long long*)x, b = *(const long long*)y;
    return (a > b) - (a < b);
}

long long safest_pairs(int n, int m, const int* from_village, const int* to_village) {
    int* head = malloc((n + 1) * sizeof(int));
    int* next = malloc((2 * m + 1) * sizeof(int));
    int* to = malloc((2 * m + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int e = 0; e < m; e++) {
        int u = from_village[e], v = to_village[e];
        to[2 * e] = v;
        next[2 * e] = head[u];
        head[u] = 2 * e;
        to[2 * e + 1] = u;
        next[2 * e + 1] = head[v];
        head[v] = 2 * e + 1;
    }
    int* tin = calloc(n + 1, sizeof(int));
    int* low = calloc(n + 1, sizeof(int));
    int* par = calloc(n + 1, sizeof(int));
    int* used = malloc((n + 1) * sizeof(int));
    int* order = malloc(n * sizeof(int));
    int* stack = malloc(n * sizeof(int));
    for (int i = 0; i <= n; i++) used[i] = -1;
    order[0] = stack[0] = 1;
    tin[1] = low[1] = 1;
    int seen = 1, depth = 1;
    while (depth > 0) {
        int v = stack[depth - 1];
        int h = head[v];
        if (h >= 0) {
            head[v] = next[h];
            int u = to[h], e = h / 2;
            if (e == used[v]) continue;
            if (tin[u]) {
                if (tin[u] < low[v]) low[v] = tin[u];
            } else {
                order[seen++] = u;
                tin[u] = low[u] = seen;
                par[u] = v;
                used[u] = e;
                stack[depth++] = u;
            }
        } else {
            depth--;
            if (par[v] && low[v] < low[par[v]]) low[par[v]] = low[v];
        }
    }
    int* comp = calloc(n + 1, sizeof(int));
    int* size = calloc(n, sizeof(int));
    int* th = malloc(n * sizeof(int));
    int* tn = malloc(2 * n * sizeof(int));
    int* tt = malloc(2 * n * sizeof(int));
    int* deg = calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) th[i] = -1;
    int k = 0, links = 0;
    for (int i = 0; i < n; i++) {
        int v = order[i];
        if (low[v] == tin[v]) {
            comp[v] = k++;
            if (v != 1) {
                int a = comp[par[v]], b = comp[v];
                tt[links] = b;
                tn[links] = th[a];
                th[a] = links++;
                tt[links] = a;
                tn[links] = th[b];
                th[b] = links++;
                deg[a]++;
                deg[b]++;
            }
        } else {
            comp[v] = comp[par[v]];
        }
        size[comp[v]] += 1;
    }
    long long already = 0, best = 0;
    for (int i = 0; i < k; i++) already += (long long)size[i] * (size[i] - 1) / 2;
    char* done = calloc(k, 1);
    int* todo = calloc(k + 1, sizeof(int));
    int* below = malloc(k * sizeof(int));
    int* heavy = malloc(k * sizeof(int));
    int* from = malloc(k * sizeof(int));
    int* nodes = malloc(k * sizeof(int));
    int* walk = malloc(k * sizeof(int));
    int* branch = malloc((k + 1) * sizeof(int));
    long long* sum = malloc(k * sizeof(long long));
    long long* pairs = malloc(k * sizeof(long long));
    long long* end_s = malloc(k * sizeof(long long));
    long long* end_q = malloc(k * sizeof(long long));
    long long* xs = malloc(k * sizeof(long long));
    long long* slope = malloc((4 * k + 4) * sizeof(long long));
    long long* base = malloc((4 * k + 4) * sizeof(long long));
    int waiting = 1;
    while (waiting > 0) {
        int start = todo[--waiting];
        int total = 1;
        nodes[0] = start;
        from[start] = -1;
        for (int i = 0; i < total; i++) {
            int v = nodes[i];
            below[v] = 1;
            heavy[v] = 0;
            for (int h = th[v]; h >= 0; h = tn[h]) {
                int u = tt[h];
                if (u != from[v] && !done[u]) {
                    from[u] = v;
                    nodes[total++] = u;
                }
            }
        }
        int centre = -1;
        for (int i = total - 1; i >= 0; i--) {
            int v = nodes[i], p = from[v];
            int most = heavy[v] > total - below[v] ? heavy[v] : total - below[v];
            if (centre < 0 && most * 2 <= total) centre = v;
            if (p >= 0) {
                below[p] += below[v];
                if (below[v] > heavy[p]) heavy[p] = below[v];
            }
        }
        done[centre] = 1;
        long long extra = size[centre];
        int count = 0, branches = 0;
        for (int f = th[centre]; f >= 0; f = tn[f]) {
            int first = tt[f];
            if (done[first]) continue;
            todo[waiting++] = first;
            branch[branches++] = count;
            walk[0] = first;
            from[first] = centre;
            sum[first] = size[first];
            pairs[first] = 0;
            int length = 1;
            for (int i = 0; i < length; i++) {
                int v = walk[i], leaf = 1;
                for (int h = th[v]; h >= 0; h = tn[h]) {
                    int u = tt[h];
                    if (u != from[v] && !done[u]) {
                        leaf = 0;
                        from[u] = v;
                        sum[u] = sum[v] + size[u];
                        pairs[u] = pairs[v] + sum[v] * size[u];
                        walk[length++] = u;
                    }
                }
                if (leaf && deg[v] == 1) {
                    end_s[count] = sum[v];
                    end_q[count] = pairs[v];
                    count++;
                }
            }
        }
        if (branches == 0) continue;
        branch[branches] = count;
        memcpy(xs, end_s, count * sizeof(long long));
        qsort(xs, count, sizeof(long long), by_value);
        int len = 0;
        for (int i = 0; i < count; i++)
            if (len == 0 || xs[i] != xs[len - 1]) xs[len++] = xs[i];
        memset(slope, 0, 4 * len * sizeof(long long));
        memset(base, 0, 4 * len * sizeof(long long));
        for (int g = 0; g < branches; g++) {
            for (int i = branch[g]; i < branch[g + 1]; i++) {
                long long s = end_s[i], most = 0;
                int lo = 0, hi = len - 1, node = 1;
                while (1) {
                    long long value = slope[node] * s + base[node];
                    if (value > most) most = value;
                    if (lo == hi) break;
                    int mid = (lo + hi) / 2;
                    if (s <= xs[mid]) {
                        node = 2 * node;
                        hi = mid;
                    } else {
                        node = 2 * node + 1;
                        lo = mid + 1;
                    }
                }
                long long found = most + end_q[i] + extra * s;
                if (found > best) best = found;
            }
            for (int i = branch[g]; i < branch[g + 1]; i++) {
                long long a = end_s[i], b = end_q[i] + extra * end_s[i];
                int lo = 0, hi = len - 1, node = 1;
                while (1) {
                    int mid = (lo + hi) / 2;
                    if (a * xs[mid] + b > slope[node] * xs[mid] + base[node]) {
                        long long swap_a = slope[node], swap_b = base[node];
                        slope[node] = a;
                        base[node] = b;
                        a = swap_a;
                        b = swap_b;
                    }
                    if (lo == hi) break;
                    if (a * xs[lo] + b > slope[node] * xs[lo] + base[node]) {
                        node = 2 * node;
                        hi = mid;
                    } else {
                        node = 2 * node + 1;
                        lo = mid + 1;
                    }
                }
            }
        }
    }
    return already + best;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* u = malloc((m + 1) * sizeof(int));
    int* v = malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &u[i], &v[i]);
    printf("%lld\n", safest_pairs(n, m, u, v));
    return 0;
}
