#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int *order, *up, *tin, *low;

/* depth-first walk without recursion */
static void walk(int n, int m, const int* a, const int* b, int root) {
    int* start = (int*)calloc(n + 2, sizeof(int));
    int* near = (int*)malloc((2 * m + 1) * sizeof(int));
    int* pos = (int*)malloc((n + 2) * sizeof(int));
    int* stack = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i < m; i++) {
        start[a[i]]++;
        start[b[i]]++;
    }
    for (int v = 1; v <= n + 1; v++) start[v] += start[v - 1];
    for (int i = m - 1; i >= 0; i--) {
        near[--start[a[i]]] = b[i];
        near[--start[b[i]]] = a[i];
    }
    memcpy(pos, start, (n + 2) * sizeof(int));
    order = (int*)malloc((n + 1) * sizeof(int));
    up = (int*)calloc(n + 1, sizeof(int));
    tin = (int*)calloc(n + 1, sizeof(int));
    int seen = 0, top = 0;
    order[seen++] = root;
    tin[root] = seen;
    stack[top++] = root;
    while (top > 0) {
        int v = stack[top - 1];
        if (pos[v] == start[v + 1]) {
            top--;
            continue;
        }
        int x = near[pos[v]++];
        if (tin[x]) continue;
        order[seen++] = x;
        tin[x] = seen;
        up[x] = v;
        stack[top++] = x;
    }
    low = (int*)malloc((n + 1) * sizeof(int));
    memcpy(low, tin, (n + 1) * sizeof(int));
    for (int i = n - 1; i >= 0; i--) {
        int v = order[i], p = up[v];
        for (int j = start[v]; j < start[v + 1]; j++)
            if (tin[near[j]] < low[v]) low[v] = tin[near[j]];
        if (p && low[v] < low[p]) low[p] = low[v];
    }
    free(start);
    free(near);
    free(pos);
    free(stack);
}

/* w[1..n] are the loads, track i joins a[i] and b[i]. Return the smallest risk. */
long long least_risk(int n, int m, const int* w, const int* a, const int* b) {
    walk(n, m, a, b, 1);
    int* block = (int*)calloc(n + 1, sizeof(int));
    int* parts = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i < n; i++) {
        int v = order[i], p = up[v];
        parts[v]++;
        if (low[v] >= tin[p]) {
            block[v] = v;
            parts[p]++;
        } else {
            block[v] = block[p];
        }
    }
    long long total = 0, best = 0;
    for (int v = 1; v <= n; v++)
        if (parts[v] >= 2) total += w[v];
    long long* first = (long long*)calloc(n + 1, sizeof(long long));
    long long* second = (long long*)calloc(n + 1, sizeof(long long));
    long long* inside = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = n - 1; i >= 0; i--) {
        int v = order[i], c = block[v], p = up[v];
        long long healed = parts[v] == 2 ? w[v] : 0;
        if (healed + first[v] + second[v] > best) best = healed + first[v] + second[v];
        if (i == 0) break;
        long long arm = healed + first[v];
        if (inside[c] + arm > best) best = inside[c] + arm;
        if (arm > inside[c]) inside[c] = arm;
        if (c == v) {
            if (inside[c] > first[p]) {
                second[p] = first[p];
                first[p] = inside[c];
            } else if (inside[c] > second[p]) {
                second[p] = inside[c];
            }
        }
    }
    free(block);
    free(parts);
    free(first);
    free(second);
    free(inside);
    return total - best;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* w = (int*)calloc(n + 1, sizeof(int));
    int* a = (int*)calloc(m, sizeof(int));
    int* b = (int*)calloc(m, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &w[i]);
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    printf("%lld\n", least_risk(n, m, w, a, b));
    return 0;
}
