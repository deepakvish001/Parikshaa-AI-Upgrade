#include <stdio.h>
#include <stdlib.h>

/* The template: read everything, then solve. k reaches 10^18: keep positions and times in long long. */
void solve(int m, const char *s, const long long *ks, int q, long long tx, long long ty) {
    /* TODO: for every k print "x y" (the cell after k steps), then the first time on (tx, ty) or -1 */
}

int main(void) {
    int m, q;
    if (scanf("%d %d", &m, &q) != 2) return 0;
    char *s = malloc((size_t)m + 2);
    if (scanf("%s", s) != 1) return 0;
    long long *ks = malloc(sizeof(long long) * (size_t)q);
    for (int i = 0; i < q; i++) if (scanf("%lld", &ks[i]) != 1) return 0;
    long long tx, ty;
    if (scanf("%lld %lld", &tx, &ty) != 2) return 0;
    solve(m, s, ks, q, tx, ty);
    return 0;
}
