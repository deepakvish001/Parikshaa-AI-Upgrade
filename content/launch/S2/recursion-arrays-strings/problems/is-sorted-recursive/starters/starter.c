#include <stdio.h>

long long a[5000];

/* Return the first index j >= i with arr[j] > arr[j + 1], or -1 if there is none. Use recursion, no loop.
   Base case: i + 1 >= n (no pair left). Equal neighbours are fine. */
int first_drop(const long long* arr, int n, int i) {
    /* TODO: your code here */
    return 0;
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
