#include <stdio.h>
#include <stdlib.h>

/* C has no ready-made hash set, so this version sorts instead: after sorting, a run of
   consecutive numbers sits side by side, and repeats sit next to each other too. */
static int a[100000];

static int cmp_int(const void *p, const void *q) {
    int x = *(const int *)p, y = *(const int *)q;
    return (x > y) - (x < y);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    qsort(a, n, sizeof(int), cmp_int);
    int best = 1, cur = 1;
    for (int i = 1; i < n; i++) {
        if (a[i] == a[i - 1]) continue;          /* a repeat: the run neither grows nor breaks */
        if (a[i] == a[i - 1] + 1) cur++;         /* the next number: the run grows */
        else cur = 1;                            /* a gap: a new run starts here */
        if (cur > best) best = cur;              /* checked every step, so the last run counts too */
    }
    printf("%d\n", best);
    return 0;
}
