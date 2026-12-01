#include <stdio.h>

long long a[5000];

int first_drop(const long long* arr, int n, int i) {
    /* Base case: fewer than two values from i on, so no pair is left to compare. */
    if (i + 1 >= n) return -1;
    /* Base case: the pair (i, i + 1) goes down. It is the first, because every earlier pair was fine. */
    if (arr[i] > arr[i + 1]) return i;
    /* Equal neighbours are fine (non-decreasing). Leap of faith: check the pairs from i + 1 on. */
    return first_drop(arr, n, i + 1);
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        scanf("%d", &n);
        for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
        int d = first_drop(a, n, 0);
        if (d == -1) printf("SORTED\n");
        else printf("%d\n", d);
    }
    return 0;
}
