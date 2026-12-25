#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define P 998244353LL

static long long inverse_of(long long value) {
    long long result = 1, e = P - 2;
    while (e > 0) {
        if (e & 1) result = result * value % P;
        value = value * value % P;
        e >>= 1;
    }
    return result;
}

/* Passage i joins a[i] and b[i]; x[v] and y[v] are percents for aisle v (index 0 unused). Returns the answer mod P. */
long long library_minutes(int n, const int* a, const int* b, const int* x, const int* y) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* next = (int*)malloc(2 * n * sizeof(int));
    int* to = (int*)malloc(2 * n * sizeof(int));
    int* degree = (int*)calloc(n + 1, sizeof(int));
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)malloc(n * sizeof(int));
    long long* keep = (long long*)calloc(n + 1, sizeof(long long));
    long long* konst = (long long*)calloc(n + 1, sizeof(long long));
    long long* home = (long long*)calloc(n + 1, sizeof(long long));
    for (int v = 0; v <= n; v++) head[v] = -1;
    int edges = 0;
    for (int i = 0; i < n - 1; i++) {
        to[edges] = b[i];
        next[edges] = head[a[i]];
        head[a[i]] = edges++;
        to[edges] = a[i];
        next[edges] = head[b[i]];
        head[b[i]] = edges++;
        degree[a[i]]++;
        degree[b[i]]++;
    }
    order[0] = 1;
    int size = 1;
    for (int i = 0; i < size; i++) {
        int v = order[i];
        for (int e = head[v]; e >= 0; e = next[e])
            if (to[e] != parent[v]) {
                parent[to[e]] = v;
                order[size++] = to[e];
            }
    }
    long long hundred = inverse_of(100);
    for (int i = n - 1; i >= 0; i--) {
        int v = order[i];
        long long stay = (100 - x[v] - y[v]) * hundred % P;
        long long step = degree[v] > 0 ? stay * inverse_of(degree[v]) % P : 0;
        long long left = degree[v] > 0 ? 1 : (1 - stay + P) % P;
        long long extra = 1, back = y[v] * hundred % P;
        for (int e = head[v]; e >= 0; e = next[e]) {
            int u = to[e];
            if (u == parent[v]) continue;
            left = (left - step * keep[u] % P + P) % P;
            extra = (extra + step * konst[u]) % P;
            back = (back + step * home[u]) % P;
        }
        if (v == 1) {
            left = (left - back + P) % P;
            back = 0;
        }
        long long solve = inverse_of(left);
        keep[v] = step * solve % P;
        konst[v] = extra * solve % P;
        home[v] = back * solve % P;
    }
    long long answer = konst[1];
    free(head);
    free(next);
    free(to);
    free(degree);
    free(parent);
    free(order);
    free(keep);
    free(konst);
    free(home);
    return answer;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    int* b = (int*)malloc(n * sizeof(int));
    int* x = (int*)calloc(n + 1, sizeof(int));
    int* y = (int*)calloc(n + 1, sizeof(int));
    for (int i = 0; i < n - 1; i++) scanf("%d %d", &a[i], &b[i]);
    for (int v = 1; v <= n; v++) scanf("%d %d", &x[v], &y[v]);
    printf("%lld\n", library_minutes(n, a, b, x, y));
    free(a);
    free(b);
    free(x);
    free(y);
    return 0;
}
