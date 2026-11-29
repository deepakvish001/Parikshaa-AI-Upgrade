#include <stdio.h>
#include <limits.h>

static long long a[100000];

/* One walk, two variables: first = the largest so far,
   second = the largest value STRICTLY smaller than first.
   Returns LLONG_MIN when there is no second highest score. */
long long second_highest(const long long *a, int n) {
    long long first = LLONG_MIN;
    long long second = LLONG_MIN;
    for (int i = 0; i < n; i++) {
        long long x = a[i];
        if (x > first) {
            second = first;
            first = x;
        } else if (x < first && x > second) {
            second = x;
        }
    }
    return second;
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
