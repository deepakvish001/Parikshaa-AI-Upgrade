#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int a, b, v, key; } Order;
static int by_key(const void* p, const void* q) { return ((const Order*)p)->key - ((const Order*)q)->key; }
static int dp[251][251];
int best_value(int n, int T, const int* a, const int* b, const int* v) {
    Order* order = (Order*)malloc(n * sizeof(Order));
    for (int i = 0; i < n; i++) order[i] = (Order){a[i], b[i], v[i], a[i] < b[i] ? a[i] : 1000 - b[i]};
    qsort(order, n, sizeof(Order), by_key);
    for (int i = 0; i <= T; i++)
        for (int j = 0; j <= T; j++) dp[i][j] = -1;
    dp[0][0] = 0;
    int best = 0;
    for (int k = 0; k < n; k++) {
        Order o = order[k];
        for (int clerk = T - o.a - o.b; clerk >= 0; clerk--) {
            for (int judge = clerk; judge <= T; judge++) {
                if (dp[clerk][judge] < 0) continue;
                int typed = clerk + o.a;
                int sign = (judge > typed ? judge : typed) + o.b;
                if (sign > T) continue;
                if (dp[clerk][judge] + o.v > dp[typed][sign]) dp[typed][sign] = dp[clerk][judge] + o.v;
                if (dp[typed][sign] > best) best = dp[typed][sign];
            }
        }
    }
    free(order);
    return best;
}

int main(void) {
    int n, T;
    if (scanf("%d %d", &n, &T) != 2) return 0;
    int a[100], b[100], v[100];
    for (int i = 0; i < n; i++) scanf("%d %d %d", &a[i], &b[i], &v[i]);
    printf("%d\n", best_value(n, T, a, b, v));
    return 0;
}
