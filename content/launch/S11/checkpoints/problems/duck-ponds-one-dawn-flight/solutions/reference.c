#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Ponds are 1..n, edge k joins eu[k] and ev[k]. Return 1 and fill answer[0..1] for pond 1, or return 0. */
int pond_range(int n, const long long* a, const long long* low, const long long* high, const int* eu, const int* ev, long long* answer) {
    int* head = malloc((n + 1) * sizeof(int));
    int* nxt = malloc(2 * n * sizeof(int));
    int* to = malloc(2 * n * sizeof(int));
    int* parent = calloc(n + 1, sizeof(int));
    int* order = malloc(n * sizeof(int));
    long long* in_least = calloc(n + 1, sizeof(long long));
    long long* in_most = calloc(n + 1, sizeof(long long));
    long long* out_least = calloc(n + 1, sizeof(long long));
    long long* out_most = calloc(n + 1, sizeof(long long));
    for (int i = 0; i <= n; i++) head[i] = -1;
    int m = 0;
    for (int k = 0; k < n - 1; k++) {
        to[m] = ev[k];
        nxt[m] = head[eu[k]];
        head[eu[k]] = m++;
        to[m] = eu[k];
        nxt[m] = head[ev[k]];
        head[ev[k]] = m++;
    }
    order[0] = 1;
    int size = 1, found = 0;
    for (int k = 0; k < size; k++) {
        int u = order[k];
        for (int e = head[u]; e >= 0; e = nxt[e]) {
            if (to[e] != parent[u]) {
                parent[to[e]] = u;
                order[size++] = to[e];
            }
        }
    }
    for (int k = n - 1; k >= 0; k--) {
        int v = order[k];
        if (out_least[v] > a[v] || in_least[v] > high[v]) break;
        long long out = a[v] < out_most[v] ? a[v] : out_most[v];
        if (v == 1) {
            long long smallest = a[v] + in_least[v] - out;
            long long largest = a[v] + in_most[v] - out_least[v];
            if (smallest < low[v]) smallest = low[v];
            if (largest > high[v]) largest = high[v];
            if (smallest <= largest) {
                answer[0] = smallest;
                answer[1] = largest;
                found = 1;
            }
            break;
        }
        long long least = a[v] + in_least[v] - out - high[v];
        long long spare = in_most[v] - low[v];
        long long most = a[v] - out_least[v] + (spare < 0 ? spare : 0);
        int p = parent[v];
        if (least > 0) in_least[p] += least;
        else out_most[p] -= least;
        if (most > 0) in_most[p] += most;
        else out_least[p] -= most;
    }
    free(head);
    free(nxt);
    free(to);
    free(parent);
    free(order);
    free(in_least);
    free(in_most);
    free(out_least);
    free(out_most);
    return found;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* a = malloc((n + 1) * sizeof(long long));
    long long* low = malloc((n + 1) * sizeof(long long));
    long long* high = malloc((n + 1) * sizeof(long long));
    int* eu = malloc(n * sizeof(int));
    int* ev = malloc(n * sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%lld %lld %lld", &a[i], &low[i], &high[i]);
    for (int k = 0; k < n - 1; k++) scanf("%d %d", &eu[k], &ev[k]);
    long long answer[2];
    if (pond_range(n, a, low, high, eu, ev, answer)) printf("%lld %lld\n", answer[0], answer[1]);
    else printf("-1\n");
    free(a);
    free(low);
    free(high);
    free(eu);
    free(ev);
    return 0;
}
