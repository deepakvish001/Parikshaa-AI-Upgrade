#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long sum_best_tags(const char* s, int k) {
    const long long mod = 1000000007, tenth = 700000005;
    int n = strlen(s);
    long long* power = (long long*)malloc((n + 1) * sizeof(long long));
    long long* suffix = (long long*)calloc(n + 1, sizeof(long long));
    power[0] = 1;
    for (int i = 1; i <= n; i++) power[i] = power[i - 1] * 10 % mod;
    for (int i = n - 1; i >= 0; i--) suffix[i] = ((s[i] - '0') * power[n - 1 - i] + suffix[i + 1]) % mod;
    int start = n - k, tail = start + 1;
    int* run = (int*)malloc((2 * n + 2) * sizeof(int));
    int head = n, end = n + 1;
    run[head] = s[start] - '0';
    long long value = run[head], total = 0;
    for (int i = start; i >= 0; i--) {
        int d = s[i] - '0';
        if (i < start && d >= run[head]) {
            value = (value + d * power[end - head]) % mod;
            run[--head] = d;
            value = (value - run[--end] + mod) * tenth % mod;
        }
        while (tail < n && s[tail] - '0' <= run[end - 1]) {
            run[end++] = s[tail] - '0';
            value = (value * 10 + run[end - 1]) % mod;
            tail++;
        }
        total = (total + value * power[n - tail] + suffix[tail]) % mod;
    }
    free(power);
    free(suffix);
    free(run);
    return total;
}

static char text[200005];

int main(void) {
    int n, k;
    if (scanf("%d %d %200002s", &n, &k, text) != 3) return 0;
    printf("%lld\n", sum_best_tags(text, k));
    return 0;
}
