#include <stdio.h>
#include <stdlib.h>

#define MOD 1000000007LL

/* grit(l..r) = min(a[l..r]) * sum(a[l..r]). Each stretch is owned by its LEFTMOST minimum i:
   l in (L, i] with L = previous index with a <= a[i], r in [i, R) with R = next index with a < a[i].
   sum over those stretches of sum(a[l..r]) = (i - L) * (Q[R+1] - Q[i+1]) - (R - i) * (Q[i+1] - Q[L+1]),
   with P = prefix sums of a and Q = prefix sums of P, all modulo MOD (differences made non-negative). */
long long total_grit(const int *a, int n) {
    long long *P = malloc(sizeof(long long) * (n + 1)), *Q = malloc(sizeof(long long) * (n + 2));
    int *left = malloc(sizeof(int) * n), *right = malloc(sizeof(int) * n), *st = malloc(sizeof(int) * n);
    P[0] = 0;
    for (int k = 0; k < n; k++) P[k + 1] = (P[k] + a[k]) % MOD;
    Q[0] = 0;
    for (int k = 0; k <= n; k++) Q[k + 1] = (Q[k] + P[k]) % MOD;
    int top = 0;
    for (int i = 0; i < n; i++) {
        while (top > 0 && a[st[top - 1]] > a[i]) top--;
        left[i] = top == 0 ? -1 : st[top - 1];
        st[top++] = i;
    }
    top = 0;
    for (int i = n - 1; i >= 0; i--) {
        while (top > 0 && a[st[top - 1]] >= a[i]) top--;
        right[i] = top == 0 ? n : st[top - 1];
        st[top++] = i;
    }
    long long total = 0;
    for (int i = 0; i < n; i++) {
        int L = left[i], R = right[i];
        long long plus = (Q[R + 1] - Q[i + 1] + MOD) % MOD;
        long long minus = (Q[i + 1] - Q[L + 1] + MOD) % MOD;
        long long share = ((long long)(i - L) * plus % MOD - (long long)(R - i) * minus % MOD + MOD) % MOD;
        total = (total + a[i] * share) % MOD;
    }
    free(P); free(Q); free(left); free(right); free(st);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int *a = malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", total_grit(a, n));
    free(a);
    return 0;
}
