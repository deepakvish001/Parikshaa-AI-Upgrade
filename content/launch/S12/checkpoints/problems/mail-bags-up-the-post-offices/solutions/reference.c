#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* p[i] is the office above office i, for i = 2..n; a[i] is its bags. Index 0 is not used. */
int winning_moves(int n, long long k, const int* p, const long long* a) {
    long long size = k + 1, total = 0;
    char* odd = (char*)calloc(n + 1, 1);
    for (int v = 2; v <= n; v++) {
        odd[v] = !odd[p[v]];
        if (odd[v]) total ^= a[v] % size;
    }
    int count = 0;
    for (int v = 2; total != 0 && v <= n; v++) {
        int u = odd[v] ? v : p[v];
        long long now = a[u] % size, want = now ^ total;
        if (want < size) {
            long long t = ((odd[v] ? now - want : want - now) + size) % size;
            if (t >= 1 && t <= a[v]) count++;
        }
    }
    free(odd);
    return count;
}

int main(void) {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    int* p = (int*)calloc(n + 1, sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d", &p[i]);
    long long* a = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 1; i <= n; i++) scanf("%lld", &a[i]);
    printf("%d\n", winning_moves(n, k, p, a));
    free(p);
    free(a);
    return 0;
}
