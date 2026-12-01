#include <stdio.h>
#include <stdlib.h>

/* Strength of a squad = (weakest stamina) * (total stamina). For each player i, take the widest
   squad in which s[i] is the weakest: it runs between the nearest strictly smaller player on each side.
   The total can reach 10^11 and the strength 10^17: long long. */
long long best_strength(const int *s, int n) {
    long long *pre = malloc(sizeof(long long) * (n + 1));
    int *left = malloc(sizeof(int) * n), *right = malloc(sizeof(int) * n), *st = malloc(sizeof(int) * n);
    int top = 0;
    pre[0] = 0;
    for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + s[i];
    for (int i = 0; i < n; i++) {
        while (top > 0 && s[st[top - 1]] >= s[i]) top--;
        left[i] = top == 0 ? -1 : st[top - 1];
        st[top++] = i;
    }
    top = 0;
    for (int i = n - 1; i >= 0; i--) {
        while (top > 0 && s[st[top - 1]] >= s[i]) top--;
        right[i] = top == 0 ? n : st[top - 1];
        st[top++] = i;
    }
    long long best = 0;
    for (int i = 0; i < n; i++) {
        long long total = pre[right[i]] - pre[left[i] + 1];
        long long strength = (long long)s[i] * total;
        if (strength > best) best = strength;
    }
    free(pre); free(left); free(right); free(st);
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int *s = malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) scanf("%d", &s[i]);
    printf("%lld\n", best_strength(s, n));
    free(s);
    return 0;
}
