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

/* road i joins a[i] and b[i] with camera number c[i]. Returns the pairs and writes the sum of codes. */
long long clear_trips(int n, int m, const int* a, const int* b, const int* c, long long* sum) {
    walk(n, m, a, b, 1);
    int* above = (int*)calloc(n + 1, sizeof(int));
    int* code = (int*)calloc(n + 1, sizeof(int));
    int* block = (int*)calloc(n + 1, sizeof(int));
    int* group = (int*)calloc(n + 1, sizeof(int));
    int* spoilt = (int*)calloc(n + 1, sizeof(int));
    long long* size = (long long*)calloc(n + 1, sizeof(long long));
    long long* ones = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 0; i < m; i++) {
        if (up[a[i]] == b[i]) above[a[i]] = c[i];
        else if (up[b[i]] == a[i]) above[b[i]] = c[i];
    }
    for (int i = 1; i < n; i++) {
        int v = order[i], p = up[v];
        code[v] = code[p] ^ above[v];
        block[v] = low[v] >= tin[p] ? v : block[p];
    }
    for (int i = 0; i < m; i++) {
        int deep = tin[a[i]] > tin[b[i]] ? a[i] : b[i];
        if (code[a[i]] ^ code[b[i]] ^ c[i]) spoilt[block[deep]] = 1;
    }
    group[1] = 1;
    size[1] = 1;
    for (int i = 1; i < n; i++) {
        int v = order[i];
        group[v] = spoilt[block[v]] ? v : group[up[v]];
        size[group[v]]++;
    }
    long long pairs = 0, total = 0;
    for (int g = 1; g <= n; g++) pairs += size[g] * (size[g] - 1) / 2;
    for (int bit = 0; bit < 20; bit++) {
        memset(ones, 0, (n + 1) * sizeof(long long));
        for (int v = 1; v <= n; v++) ones[group[v]] += code[v] >> bit & 1;
        for (int g = 1; g <= n; g++) total += (ones[g] * (size[g] - ones[g])) << bit;
    }
    free(above);
    free(code);
    free(block);
    free(group);
    free(spoilt);
    free(size);
    free(ones);
    *sum = total;
    return pairs;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* a = (int*)calloc(m, sizeof(int));
    int* b = (int*)calloc(m, sizeof(int));
    int* c = (int*)calloc(m, sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d %d", &a[i], &b[i], &c[i]);
    long long sum;
    long long pairs = clear_trips(n, m, a, b, c, &sum);
    printf("%lld %lld\n", pairs, sum);
    return 0;
}
