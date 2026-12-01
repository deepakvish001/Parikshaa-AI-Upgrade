#include <stdio.h>
#include <stdlib.h>

/* Number of (x, y) with 1 <= x <= a, 1 <= y <= b and x + y - 1 <= W. */
long long pairs_within(long long a, long long b, long long W) {
    long long A = a < W ? a : W;
    long long c = W - b + 1;
    if (c > A) c = A;
    if (c < 0) c = 0;
    long long full = c * b;
    long long lo = W - A + 1, hi = W - c;
    long long part = hi >= lo ? hi * (hi + 1) / 2 - (lo - 1) * lo / 2 : 0;
    return full + part;
}

/* Each combo is owned by its LEFTMOST cheapest dish i: it starts after L (previous dish with price <= a[i])
   and ends before R (next dish with price < a[i]). Dish i owns the combos of length <= W among those. */
long long short_combo_total(const int *a, int n, int W) {
    int *left = malloc(sizeof(int) * n), *right = malloc(sizeof(int) * n), *st = malloc(sizeof(int) * n);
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
    for (int i = 0; i < n; i++) total += pairs_within(i - left[i], right[i] - i, W) * a[i];
    free(left); free(right); free(st);
    return total;
}

int main(void) {
    int n, W;
    if (scanf("%d %d", &n, &W) != 2) return 0;
    int *a = malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", short_combo_total(a, n, W));
    free(a);
    return 0;
}
