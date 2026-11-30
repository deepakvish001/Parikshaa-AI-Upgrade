#include <stdio.h>

/* C has only stdio, so there is nothing to mix: scanf for the numbers, then " %100[^\n]" for the
   name: the space skips the end of line 2, and [^\n] takes every character up to the end of line 3. */
int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long total = 0, best = 0;
    for (int i = 0; i < n; i++) {
        long long p;
        if (scanf("%lld", &p) != 1) return 0;
        total += p;
        if (p > best) best = p;
    }
    char name[128];
    if (scanf(" %100[^\n]", name) != 1) return 0;
    printf("%s\n%lld %lld\n", name, total, best);
    return 0;
}
