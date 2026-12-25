#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* cost[i] is the price of a support at metre i, 1 <= i < n. Returns the cost and writes the spans. */
long long build_bridge(int n, int low, int high, const long long* cost, int* out_spans) {
    long long* money = (long long*)malloc((n + 1) * sizeof(long long));
    int* spans = (int*)calloc(n + 1, sizeof(int));
    int* q = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) money[i] = -1;
    money[0] = 0;
    int head = 0, tail = 0;
    for (int i = low; i <= n; i++) {
        int j = i - low;
        if (money[j] >= 0) {
            while (tail > head && (money[q[tail - 1]] > money[j] || (money[q[tail - 1]] == money[j] && spans[q[tail - 1]] >= spans[j]))) tail--;
            q[tail++] = j;
        }
        while (head < tail && q[head] < i - high) head++;
        if (head < tail) {
            money[i] = money[q[head]] + (i < n ? cost[i] : 0);
            spans[i] = spans[q[head]] + 1;
        }
    }
    long long answer = money[n];
    *out_spans = spans[n];
    free(money);
    free(spans);
    free(q);
    return answer;
}

int main(void) {
    int n, low, high;
    if (scanf("%d %d %d", &n, &low, &high) != 3) return 0;
    long long* cost = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 1; i < n; i++) scanf("%lld", &cost[i]);
    int spans;
    long long money = build_bridge(n, low, high, cost, &spans);
    if (money < 0) printf("-1\n");
    else printf("%lld %d\n", money, spans);
    free(cost);
    return 0;
}
