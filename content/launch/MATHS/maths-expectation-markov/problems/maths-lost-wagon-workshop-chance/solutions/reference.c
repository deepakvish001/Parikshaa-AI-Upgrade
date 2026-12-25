#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* t[i] is the type of junction i, parent[i] its parent (i = 2..n). Writes n values mod 998244353 into value[1..n]. */
void workshop_chance(int n, const int* t, const int* parent, long long* value) {
    const long long M = 998244353;
    long long* degree = (long long*)calloc(n + 1, sizeof(long long));
    long long* top_a = (long long*)calloc(n + 1, sizeof(long long));
    long long* top_b = (long long*)calloc(n + 1, sizeof(long long));
    long long* a = (long long*)calloc(n + 1, sizeof(long long));
    long long* b = (long long*)calloc(n + 1, sizeof(long long));
    for (int v = 2; v <= n; v++) {
        degree[v]++;
        degree[parent[v]]++;
    }
    for (int v = n; v >= 1; v--) {
        if (t[v]) {
            a[v] = t[v] == 1 ? 1 : 0;
        } else {
            long long base = ((degree[v] - top_b[v]) % M + M) % M, e = M - 2, inverse = 1;
            while (e) {
                if (e & 1) inverse = inverse * base % M;
                base = base * base % M;
                e >>= 1;
            }
            a[v] = top_a[v] % M * inverse % M;
            b[v] = inverse;
        }
        int p = parent[v];
        top_a[p] += a[v];
        top_b[p] += b[v];
    }
    value[1] = a[1];
    for (int v = 2; v <= n; v++) value[v] = (a[v] + b[v] * value[parent[v]]) % M;
    free(degree);
    free(top_a);
    free(top_b);
    free(a);
    free(b);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* t = (int*)calloc(n + 1, sizeof(int));
    int* parent = (int*)calloc(n + 1, sizeof(int));
    long long* value = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 1; i <= n; i++) scanf("%d", &t[i]);
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    workshop_chance(n, t, parent, value);
    for (int i = 1; i <= n; i++) printf("%lld ", value[i]);
    printf("\n");
    free(t);
    free(parent);
    free(value);
    return 0;
}
