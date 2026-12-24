#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long cheapest_boat(int n, const int* fee, int k) {
    long long big = 1000000000000LL;
    long long* even = (long long*)malloc((n + 1) * sizeof(long long));
    long long* odd = (long long*)malloc((n + 1) * sizeof(long long));
    for (int i = 0; i <= n; i++) even[i] = odd[i] = big;
    even[0] = 0;
    for (int i = 1; i <= n; i++) {
        for (int j = i - k > 0 ? i - k : 0; j < i; j++) {
            if (odd[j] + fee[i - 1] < even[i]) even[i] = odd[j] + fee[i - 1];
            if (even[j] + fee[i - 1] < odd[i]) odd[i] = even[j] + fee[i - 1];
        }
    }
    long long answer = even[n] >= big ? -1 : even[n];
    free(even);
    free(odd);
    return answer;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* fee = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &fee[i]);
    printf("%lld\n", cheapest_boat(n, fee, k));
    free(fee);
    return 0;
}
