#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int count_spikes(int n, long long k, const long long* use) {
    long long total = use[0], days = 1;
    int spikes = 0;
    for (int i = 1; i < n; i++) {
        if (use[i] * days > total + k * days) {
            spikes++;
        } else {
            total += use[i];
            days++;
        }
    }
    return spikes;
}

int main(void) {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    long long* use = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &use[i]);
    printf("%d\n", count_spikes(n, k, use));
    free(use);
    return 0;
}
