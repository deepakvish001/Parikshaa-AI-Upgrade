#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* asked holds q values of x. Write the team size of asked[i] into result[i]. */
void team_sizes(long long n, int q, const long long* asked, long long* result) {
    for (int i = 0; i < q; i++) {
        long long first = asked[i], last = asked[i], total = 0;
        while (first <= n) {
            total += (last < n ? last : n) - first + 1;
            first = 2 * first;
            last = 2 * last + 1;
        }
        result[i] = total;
    }
}

int main(void) {
    long long n;
    int q;
    if (scanf("%lld %d", &n, &q) != 2) return 0;
    long long* asked = (long long*)malloc(q * sizeof(long long));
    long long* result = (long long*)malloc(q * sizeof(long long));
    for (int i = 0; i < q; i++) scanf("%lld", &asked[i]);
    team_sizes(n, q, asked, result);
    for (int i = 0; i < q; i++) printf("%lld\n", result[i]);
    free(asked);
    free(result);
    return 0;
}
