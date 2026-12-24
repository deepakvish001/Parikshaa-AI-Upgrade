#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long least_minutes(int n, const int* t, int k, int c) {
    long long* best = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 1; i <= n; i++) {
        int slow = 0;
        long long low = 1000000000000LL;
        for (int j = i - 1; j >= 0 && j >= i - k; j--) {
            if (t[j] > slow) slow = t[j];
            if (best[j] + slow < low) low = best[j] + slow;
        }
        best[i] = low + c;
    }
    long long answer = best[n];
    free(best);
    return answer;
}

int main(void) {
    int n, k, c;
    if (scanf("%d %d %d", &n, &k, &c) != 3) return 0;
    int* t = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &t[i]);
    printf("%lld\n", least_minutes(n, t, k, c));
    free(t);
    return 0;
}
