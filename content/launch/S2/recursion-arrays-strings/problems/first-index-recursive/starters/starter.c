#include <stdio.h>

long long a[5000];

/* Return the first index j >= i with arr[j] == x, or -1 if there is none. Use recursion, no loop.
   Base cases: i == n (not found), arr[i] == x (found). Otherwise ask first_index(arr, n, i + 1, x). */
int first_index(const long long* arr, int n, int i, long long x) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int n, q;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    scanf("%d", &q);
    while (q--) {
        long long x;
        scanf("%lld", &x);
        printf("%d\n", first_index(a, n, 0, x));
    }
    return 0;
}
