#include <stdio.h>
#include <stdlib.h>

/* Greedy: a team that is not stronger than its two neighbours (a local minimum) should join the
   weaker of its two neighbours first, paying its strength times that neighbour's strength; after
   that it never matters again. A stack of strengths that fall from bottom to top finds every such
   team in one pass. */
long long least_prize(const long long *a, int n) {
    long long *st = malloc(sizeof(long long) * (n > 0 ? n : 1));
    int top = 0;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        long long x = a[i];
        while (top > 0 && st[top - 1] <= x) {
            long long mid = st[--top];
            long long nb = (top == 0 || st[top - 1] > x) ? x : st[top - 1];
            total += mid * nb;
        }
        st[top++] = x;
    }
    while (top > 1) {
        long long mid = st[--top];
        total += mid * st[top - 1];
    }
    free(st);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *a = malloc(sizeof(long long) * n);
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    printf("%lld\n", least_prize(a, n));
    free(a);
    return 0;
}
