#include <stdio.h>
#include <stdlib.h>

/* The template: read both belts, then solve. Times reach about 10^17: keep them in long long. */
void solve(int n1, long long *d1, long long *s1, int n2, long long *d2, long long *s2) {
    /* TODO: print every finish time (belt 1, then belt 2) and the longest idle stretch, 1 per line */
}

int main(void) {
    int n1, n2;
    if (scanf("%d %d", &n1, &n2) != 2) return 0;
    long long *d1 = malloc(sizeof(long long) * (size_t)(n1 + 1)), *s1 = malloc(sizeof(long long) * (size_t)(n1 + 1));
    long long *d2 = malloc(sizeof(long long) * (size_t)(n2 + 1)), *s2 = malloc(sizeof(long long) * (size_t)(n2 + 1));
    for (int i = 0; i < n1; i++) if (scanf("%lld %lld", &d1[i], &s1[i]) != 2) return 0;
    for (int j = 0; j < n2; j++) if (scanf("%lld %lld", &d2[j], &s2[j]) != 2) return 0;
    solve(n1, d1, s1, n2, d2, s2);
    return 0;
}
