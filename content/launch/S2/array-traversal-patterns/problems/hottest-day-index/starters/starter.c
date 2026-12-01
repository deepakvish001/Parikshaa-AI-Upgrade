#include <stdio.h>

static int a[100000];

/* Return the box (0-based index) of the highest temperature.
   If two days tie, return the first of them. */
int hottest_day(const int *a, int n) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%d\n", hottest_day(a, n) + 1);
    return 0;
}
