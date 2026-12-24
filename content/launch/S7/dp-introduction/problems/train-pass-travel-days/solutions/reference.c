#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long cheapest_passes(const int* days, int n, int a, int b, int c) {
    long long* money = (long long*)calloc(n + 1, sizeof(long long));
    int week = 0, month = 0;
    for (int i = 0; i < n; i++) {
        while (days[week] <= days[i] - 7) week++;
        while (days[month] <= days[i] - 30) month++;
        long long best = money[i] + a;
        if (money[week] + b < best) best = money[week] + b;
        if (money[month] + c < best) best = money[month] + c;
        money[i + 1] = best;
    }
    long long answer = money[n];
    free(money);
    return answer;
}

int main(void) {
    int n, a, b, c;
    if (scanf("%d %d %d %d", &n, &a, &b, &c) != 4) return 0;
    int* days = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &days[i]);
    printf("%lld\n", cheapest_passes(days, n, a, b, c));
    free(days);
    return 0;
}
