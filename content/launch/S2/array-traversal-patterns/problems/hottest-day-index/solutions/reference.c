#include <stdio.h>

static int a[100000];

/* The box of the highest temperature. Box 0 is a real candidate, and strict >
   keeps the first day when two days tie. */
int hottest_day(const int *a, int n) {
    int best = 0;
    for (int i = 1; i < n; i++) {
        if (a[i] > a[best]) {
            best = i;
        }
    }
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%d\n", hottest_day(a, n) + 1);
    return 0;
}
