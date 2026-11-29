#include <stdio.h>

static int a[100000];

/* Return how many numbers in a are even. */
int count_even(const int *a, int n) {
    int even = 0;
    /* TODO: your code here */
    return even;
}

/* Return how many numbers in a are odd. */
int count_odd(const int *a, int n) {
    int odd = 0;
    /* TODO: your code here */
    return odd;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%d %d\n", count_even(a, n), count_odd(a, n));
    return 0;
}
