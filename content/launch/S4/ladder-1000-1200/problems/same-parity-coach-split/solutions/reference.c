#include <stdio.h>

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n, k;
        scanf("%lld %lld", &n, &k);
        /* All odd: 1 student in each of the first k - 1 coaches, the rest in the last. */
        long long left_odd = n - (k - 1);
        if (left_odd >= 1 && left_odd % 2 == 1) {
            printf("YES\n");
            for (long long i = 0; i < k - 1; i++) printf("1 ");
            printf("%lld\n", left_odd);
            continue;
        }
        /* All even: 2 students in each of the first k - 1 coaches, the rest in the last. */
        long long left_even = n - 2 * (k - 1);
        if (left_even >= 2 && left_even % 2 == 0) {
            printf("YES\n");
            for (long long i = 0; i < k - 1; i++) printf("2 ");
            printf("%lld\n", left_even);
        } else {
            printf("NO\n");
        }
    }
    return 0;
}
