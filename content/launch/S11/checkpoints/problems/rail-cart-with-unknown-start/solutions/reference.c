#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* d is the list of commands. Returns the number of settled blocks. */
long long count_settled(int n, long long W, const long long* d) {
    long long* walk = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 0; i < n; i++) walk[i + 1] = walk[i] + d[i];
    int* high = (int*)calloc(n + 1, sizeof(int));
    int* low = (int*)calloc(n + 1, sizeof(int));
    int high_head = 0, high_tail = 1, low_head = 0, low_tail = 1, left = 0;
    long long answer = 0;
    for (int r = 1; r <= n; r++) {
        long long x = walk[r];
        while (high_tail > high_head && walk[high[high_tail - 1]] <= x) high_tail--;
        high[high_tail++] = r;
        while (low_tail > low_head && walk[low[low_tail - 1]] >= x) low_tail--;
        low[low_tail++] = r;
        while (walk[high[high_head]] - walk[low[low_head]] >= W) {
            left++;
            if (high[high_head] < left) high_head++;
            if (low[low_head] < left) low_head++;
        }
        answer += left;
    }
    free(walk);
    free(high);
    free(low);
    return answer;
}

int main(void) {
    int n;
    long long W;
    if (scanf("%d %lld", &n, &W) != 2) return 0;
    long long* d = (long long*)malloc(sizeof(long long) * n);
    for (int i = 0; i < n; i++) scanf("%lld", &d[i]);
    printf("%lld\n", count_settled(n, W, d));
    free(d);
    return 0;
}
