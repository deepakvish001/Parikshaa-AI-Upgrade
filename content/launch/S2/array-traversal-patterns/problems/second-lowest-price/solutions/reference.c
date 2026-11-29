#include <stdio.h>
#include <limits.h>

#define NO_PRICE LLONG_MAX /* bigger than every real price */

static long long a[100000];

/* first: the lowest price so far. second: the lowest price strictly above first. */
long long second_lowest(const long long *a, int n) {
    long long first = NO_PRICE, second = NO_PRICE;
    for (int i = 0; i < n; i++) {
        long long x = a[i];
        if (x < first) {
            second = first;
            first = x;
        } else if (x > first && x < second) {
            second = x;
        }
    }
    if (second == NO_PRICE) return -1;
    return second;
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
