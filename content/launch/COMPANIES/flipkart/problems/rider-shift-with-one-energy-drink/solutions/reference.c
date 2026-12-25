#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long P[100002], f0[100002], f1[100002];
static int plain[100002], kept[100002], drink[100002];
static int heads[3], tails[3];

static void add(int* q, int k, const long long* f, int j) {
    while (tails[k] > heads[k] && f[q[tails[k] - 1]] >= f[j]) tails[k]--;
    q[tails[k]++] = j;
}

static long long least(const int* q, int k, const long long* f, int i, long long limit) {
    while (P[i - 1] - P[q[heads[k]]] > limit) heads[k]++;
    return f[q[heads[k]]];
}

/* w and v hold the n hours, starting at index 0. Returns the largest total pay. */
long long best_earnings(int n, long long E, long long B, const int* w, const int* v) {
    long long total = 0;
    for (int i = 0; i < n; i++) {
        P[i + 1] = P[i] + w[i];
        total += v[i];
    }
    for (int i = 1; i <= n + 1; i++) {
        add(plain, 0, f0, i - 1);
        add(kept, 1, f1, i - 1);
        add(drink, 2, f0, i - 1);
        long long here = i <= n ? v[i - 1] : 0;
        f0[i] = here + least(plain, 0, f0, i, E);
        long long a = least(kept, 1, f1, i, E), b = least(drink, 2, f0, i, B);
        f1[i] = here + (a < b ? a : b);
    }
    return total - f1[n + 1];
}

static int w[100000], v[100000];

int main(void) {
    int n;
    long long E, B;
    if (scanf("%d %lld %lld", &n, &E, &B) != 3) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &w[i]);
    for (int i = 0; i < n; i++) scanf("%d", &v[i]);
    printf("%lld\n", best_earnings(n, E, B, w, v));
    return 0;
}
