#include <stdio.h>

long long a[5000];

int first_index(const long long* arr, int n, int i, long long x) {
    /* Base case 1: we walked past the end, so x is not in the array. */
    if (i == n) return -1;
    /* Base case 2: found at i. It is the first one, because 0..i-1 were already checked. */
    if (arr[i] == x) return i;
    /* Leap of faith: first_index(arr, n, i + 1, x) finds the first x in arr[i+1..]. */
    return first_index(arr, n, i + 1, x);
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
