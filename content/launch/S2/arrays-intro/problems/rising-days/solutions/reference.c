#include <stdio.h>

static int a[100000];

/* Count the days, from day 2 on, that are strictly warmer than the day before. */
int count_rising_days(const int *a, int n) {
    int count = 0;
    for (int i = 1; i < n; i++) {
        if (a[i] > a[i - 1]) {
            count++;
        }
    }
    return count;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%d\n", count_rising_days(a, n));
    return 0;
}
