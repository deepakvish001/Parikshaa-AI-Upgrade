#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define M 998244353LL

static long long power(long long b, long long e) {
    long long r = 1;
    for (; e; e >>= 1, b = b * b % M)
        if (e & 1) r = r * b % M;
    return r;
}

void typing_times(int n, const int* t, const int* a, int q, const int* l, const int* r, int* answers) {
    long long inverse[101] = {0};
    for (int x = 1; x <= 100; x++) inverse[x] = 100 * power(x, M - 2) % M;
    long long percent = power(100, M - 2), shrink = 1;
    long long* grow = (long long*)malloc((n + 1) * sizeof(long long));
    long long* total = (long long*)malloc((n + 1) * sizeof(long long));
    grow[0] = 1;
    total[0] = 0;
    for (int i = 0; i < n; i++) {
        total[i + 1] = (total[i] + t[i] * shrink) % M;
        grow[i + 1] = grow[i] * inverse[a[i]] % M;
        shrink = shrink * a[i] % M * percent % M;
    }
    for (int j = 0; j < q; j++) answers[j] = (int)(grow[r[j]] * (total[r[j]] - total[l[j] - 1] + M) % M);
    free(grow);
    free(total);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* t = (int*)malloc(n * sizeof(int));
    int* a = (int*)malloc(n * sizeof(int));
    int* l = (int*)malloc(q * sizeof(int));
    int* r = (int*)malloc(q * sizeof(int));
    int* answers = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &t[i]);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int j = 0; j < q; j++) scanf("%d %d", &l[j], &r[j]);
    typing_times(n, t, a, q, l, r, answers);
    for (int j = 0; j < q; j++) printf("%d\n", answers[j]);
    return 0;
}
