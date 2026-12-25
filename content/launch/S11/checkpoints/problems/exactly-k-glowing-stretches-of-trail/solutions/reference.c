#include <limits.h>
/* v[0] is enclosure 1. Return the largest sum, or LLONG_MIN if k stretches do not fit. */
long long best_glow(int n, const int* v, int k, int a, int b) {
    if ((long long)k * (a + 1) - 1 > n) return LLONG_MIN;
    const long long step = 1 << 17;
    long long* pre = calloc(n + 1, sizeof(long long));
    long long* best = calloc(n + 1, sizeof(long long));
    long long* value = calloc(n + 1, sizeof(long long));
    int* window = malloc((n + 1) * sizeof(int));
    long long sum_abs = 0;
    for (int i = 0; i < n; i++) {
        pre[i + 1] = pre[i] + v[i] * step;
        sum_abs += v[i] < 0 ? -v[i] : v[i];
    }
    long long low = -sum_abs - 1, high = sum_abs + 1, answer = 0;
    while (low <= high) {
        long long mid = (low + high) >> 1;
        long long cost = mid * step - 1;
        int front = 0, back = 0;
        for (int i = 0; i <= n; i++) best[i] = 0;
        for (int i = a; i <= n; i++) {
            int j = i - a;
            value[j] = (j ? best[j - 1] : 0) - pre[j];
            while (back > front && value[window[back - 1]] <= value[j]) back--;
            window[back++] = j;
            if (window[front] < i - b) front++;
            long long take = value[window[front]] + pre[i] - cost;
            best[i] = take > best[i - 1] ? take : best[i - 1];
        }
        long long used = ((best[n] % step) + step) % step;
        long long total = (best[n] - used) / step;
        if (used >= k) {
            answer = total + mid * k;
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }
    free(pre);
    free(best);
    free(value);
    free(window);
    return answer;
}

int main(void) {
    int n, k, a, b;
    if (scanf("%d %d %d %d", &n, &k, &a, &b) != 4) return 0;
    int* v = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &v[i]);
    long long answer = best_glow(n, v, k, a, b);
    if (answer == LLONG_MIN) printf("IMPOSSIBLE\n");
    else printf("%lld\n", answer);
    return 0;
}
