#include <stdio.h>
#include <stdlib.h>

/* The stack keeps the wrestlers that still wait for a stronger neighbour on the right.
   From bottom to top their strengths go strictly down. */
long long min_prize(const int *s, int n) {
    int *stk = malloc(sizeof(int) * n);
    int top = 0;
    long long total = 0; /* up to about 10^11: needs 64 bits */
    for (int i = 0; i < n; i++) {
        int x = s[i];
        while (top > 0 && stk[top - 1] <= x) {
            top--;
            /* The popped wrestler loses to the weaker of its two stronger neighbours. */
            int cost = (top == 0 || x < stk[top - 1]) ? x : stk[top - 1];
            total += cost;
        }
        stk[top++] = x;
    }
    while (top > 1) {
        top--;
        total += stk[top - 1];
    }
    free(stk);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int *s = malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) scanf("%d", &s[i]);
    printf("%lld\n", min_prize(s, n));
    free(s);
    return 0;
}
