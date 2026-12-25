#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int lower(const int* a, int size, int key) {
    int lo = 0, hi = size;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (a[mid] < key) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

/* m[0..n-1] are the memories, low and high are L and K. Return the count modulo 1000000007. */
long long drain_plans(const int* m, int n, int low, int high) {
    const long long mod = 1000000007;
    long long* ways = (long long*)calloc(n + 1, sizeof(long long));
    long long* total = (long long*)calloc(n + 1, sizeof(long long));
    int* tall = (int*)malloc(n * sizeof(int));
    int* small = (int*)malloc(n * sizeof(int));
    int t = 0, s = 0;
    ways[0] = 1;
    for (int end = 1; end <= n; end++) {
        int value = m[end - 1];
        while (t > 0 && m[tall[t - 1] - 1] <= value) t--;
        tall[t++] = end;
        total[t] = (total[t - 1] + ways[end - 1]) % mod;
        while (s > 0 && m[small[s - 1] - 1] > value) s--;
        int wall = s == 0 ? 0 : small[s - 1];
        small[s++] = end;
        int from = wall + 1 > end - high + 1 ? wall + 1 : end - high + 1;
        int left = lower(tall, t, from);
        int right = lower(tall, t, end - low + 2);
        ways[end] = right > left ? (total[right] - total[left] + mod) % mod : 0;
    }
    long long answer = ways[n];
    free(ways);
    free(total);
    free(tall);
    free(small);
    return answer;
}

int main(void) {
    int n, low, high;
    if (scanf("%d %d %d", &n, &low, &high) != 3) return 0;
    int* m = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &m[i]);
    printf("%lld\n", drain_plans(m, n, low, high));
    free(m);
    return 0;
}
