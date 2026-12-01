#include <stdio.h>
#include <limits.h>

static long long a[100000];

/* Return the second highest DISTINCT score in a, or LLONG_MIN if every score is equal
   (main prints NONE for LLONG_MIN). Use one walk with two variables. */
long long second_highest(const long long *a, int n) {
    /* TODO: your code here */
    return LLONG_MIN;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        scanf("%d", &n);
        for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
        long long answer = second_highest(a, n);
        if (answer == LLONG_MIN) printf("NONE\n");
        else printf("%lld\n", answer);
    }
    return 0;
}
