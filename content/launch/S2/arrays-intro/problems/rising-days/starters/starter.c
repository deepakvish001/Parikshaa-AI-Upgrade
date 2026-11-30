#include <stdio.h>

static int a[100000];

/* Return how many days, from day 2 on, are strictly warmer than the day before. */
int count_rising_days(const int *a, int n) {
    int count = 0;
    /* TODO: your code here */
    return count;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%d\n", count_rising_days(a, n));
    return 0;
}
