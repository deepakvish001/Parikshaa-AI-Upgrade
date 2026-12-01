#include <stdio.h>

#define MAXV 1000

static int a[100000];

/* Return the number from a with the smallest count (only numbers that appear count).
   On a tie, return the smallest such number. */
int least_common(const int *a, int n) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%d\n", least_common(a, n));
    return 0;
}
