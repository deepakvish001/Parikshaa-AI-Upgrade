#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long least_uneven(int n, const int* h, int k) {
    long long big = 1000000000000LL, answer = 1000000000000LL;
    int* line = (int*)malloc(n * sizeof(int));
    long long* cost = (long long*)malloc((n + 1) * sizeof(long long));
    for (int shift = 0; shift < k && shift < n; shift++) {
        for (int i = 0; i < n; i++) line[i] = h[(i - shift + n) % n];
        cost[0] = 0;
        for (int i = 1; i <= n; i++) cost[i] = big;
        for (int i = 2; i <= n; i++) {
            int high = line[i - 1], low = line[i - 1];
            for (int j = i - 2; j >= 0 && j >= i - k; j--) {
                if (line[j] > high) high = line[j];
                if (line[j] < low) low = line[j];
                if (cost[j] + high - low < cost[i]) cost[i] = cost[j] + high - low;
            }
        }
        if (cost[n] < answer) answer = cost[n];
    }
    free(line);
    free(cost);
    return answer >= big ? -1 : answer;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* h = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &h[i]);
    printf("%lld\n", least_uneven(n, h, k));
    free(h);
    return 0;
}
