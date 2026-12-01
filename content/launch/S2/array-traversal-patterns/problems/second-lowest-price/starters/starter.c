#include <stdio.h>
#include <limits.h>

#define NO_PRICE LLONG_MAX /* bigger than every real price */

static long long a[100000];

/* Return the second lowest DISTINCT price in a, or -1 if every price is the same. */
long long second_lowest(const long long *a, int n) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    long long answer = second_lowest(a, n);
    if (answer == -1) printf("NONE\n");
    else printf("%lld\n", answer);
    return 0;
}
