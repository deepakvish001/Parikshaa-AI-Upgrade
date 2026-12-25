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

/* track i joins a[i] and b[i]. Writes the order into route and returns 1, or returns 0 if there is none. */
int opening_order(int n, int m, int s, int t, const int* a, const int* b, int* route) {
    int* c = (int*)malloc((m + 1) * sizeof(int));
    int* d = (int*)malloc((m + 1) * sizeof(int));
    memcpy(c + 1, a, m * sizeof(int));
    memcpy(d + 1, b, m * sizeof(int));
    c[0] = s; /* one extra track, taken first */
    d[0] = t;
    walk(n, m + 1, c, d, s);
    int* after = (int*)calloc(n + 1, sizeof(int));
    int* before = (int*)calloc(n + 1, sizeof(int));
    int* early = (int*)calloc(n + 1, sizeof(int));
    int* day = (int*)calloc(n + 1, sizeof(int));
    int* has_earlier = (int*)calloc(n + 1, sizeof(int));
    int* has_later = (int*)calloc(n + 1, sizeof(int));
    after[0] = s;
    after[s] = t;
    before[t] = s;
    early[s] = 1;
    for (int i = 2; i < n; i++) {
        int v = order[i], p = up[v];
        int goes_before = early[order[low[v] - 1]];
        int left = goes_before ? before[p] : p;
        int right = after[left];
        after[left] = v;
        before[v] = left;
        after[v] = right;
        before[right] = v;
        early[p] = !goes_before;
    }
    int count = 0;
    for (int v = after[0]; v; v = after[v]) {
        route[count++] = v;
        day[v] = count;
    }
    int good = route[0] == s && route[n - 1] == t;
    for (int i = 0; i < m; i++) {
        int forward = day[a[i]] < day[b[i]];
        has_later[forward ? a[i] : b[i]] = 1;
        has_earlier[forward ? b[i] : a[i]] = 1;
    }
    for (int v = 1; v <= n; v++)
        if ((v != s && !has_earlier[v]) || (v != t && !has_later[v])) good = 0;
    free(c);
    free(d);
    free(after);
    free(before);
    free(early);
    free(day);
    free(has_earlier);
    free(has_later);
    return good;
}

int main(void) {
    int n, m, s, t;
    if (scanf("%d %d %d %d", &n, &m, &s, &t) != 4) return 0;
    int* a = (int*)calloc(m, sizeof(int));
    int* b = (int*)calloc(m, sizeof(int));
    int* route = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    if (opening_order(n, m, s, t, a, b, route)) {
        for (int i = 0; i < n; i++) printf("%s%d", i ? " " : "", route[i]);
        printf("\n");
    } else {
        printf("-1\n");
    }
    return 0;
}
