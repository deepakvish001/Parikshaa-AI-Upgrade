#include <stdio.h>

static long long s[50000];
static int days[50000];

/* Fill days with the days (counted from 1) whose points beat every earlier day. Return how many.
   Day 1 always counts. */
int record_days(const long long *s, int n, int *days) {
    int m = 0;
    /* TODO: your code here */
    return m;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &s[i]);
    int m = record_days(s, n, days);
    printf("%d\n", m);
    for (int i = 0; i < m; i++) {
        if (i > 0) putchar(' ');
        printf("%d", days[i]);
    }
    putchar('\n');
    return 0;
}
