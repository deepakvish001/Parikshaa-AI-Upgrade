#include <stdio.h>

static long long a[5000];

/* Reverse a[0 .. n - 1] in place, using recursion (no loop). Let j = n - 1 - i.
   Base case: i >= j, nothing is left to swap. Otherwise swap a[i] and a[j], then call reverse_from(a, n, i + 1). */
void reverse_from(long long *a, int n, int i) {
    /* TODO: your code here */
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int k = 0; k < n; k++) scanf("%lld", &a[k]);
    reverse_from(a, n, 0);
    for (int k = 0; k < n; k++) printf(k ? " %lld" : "%lld", a[k]);
    printf("\n");
    return 0;
}
