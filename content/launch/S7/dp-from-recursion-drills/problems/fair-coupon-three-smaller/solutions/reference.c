#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long memo[31][31][31];
static char done[31][31][31];
static int A, B, C, F;

static long long value(long long x, int i, int j, int k) {
    if (x == 0) return 0;
    if (done[i][j][k]) return memo[i][j][k];
    long long trade = value(x / A, i + 1, j, k) + value(x / B, i, j + 1, k) + value(x / C, i, j, k + 1) - F;
    done[i][j][k] = 1;
    memo[i][j][k] = x > trade ? x : trade;
    return memo[i][j][k];
}

long long best_coupon(int n, int a, int b, int c, int f) {
    A = a;
    B = b;
    C = c;
    F = f;
    return value(n, 0, 0, 0);
}

int main(void) {
    int n, a, b, c, f;
    if (scanf("%d %d %d %d %d", &n, &a, &b, &c, &f) != 5) return 0;
    printf("%lld\n", best_coupon(n, a, b, c, f));
    return 0;
}
