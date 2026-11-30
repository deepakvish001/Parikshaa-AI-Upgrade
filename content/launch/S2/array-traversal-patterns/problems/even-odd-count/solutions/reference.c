#include <stdio.h>

static int a[100000];

/* A number is even when it leaves remainder 0 after dividing by 2. This is also true for -4 and for 0. */
int count_even(const int *a, int n) {
    int even = 0;
    for (int i = 0; i < n; i++) {
        if (a[i] % 2 == 0) even++;
    }
    return even;
}

/* Odd means "not even": the remainder is not 0. Never test for == 1 (in C, -7 % 2 is -1). */
int count_odd(const int *a, int n) {
    int odd = 0;
    for (int i = 0; i < n; i++) {
        if (a[i] % 2 != 0) odd++;
    }
    return odd;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%d %d\n", count_even(a, n), count_odd(a, n));
    return 0;
}
