#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int price, id;
} Order;

static int by_price(const void* a, const void* b) {
    return ((const Order*)b)->price - ((const Order*)a)->price;
}

/* due[i] and price[i] belong to order i (0-based). Writes the n answers to result. */
void lowest_prices(int n, const int* due, const int* price, int* result) {
    int* day = (int*)malloc(n * sizeof(int));
    int* chosen = (int*)calloc(n, sizeof(int));
    int* free_day = (int*)malloc((n + 1) * sizeof(int));
    int* cnt = (int*)calloc(n + 2, sizeof(int));
    int* least = (int*)malloc((n + 2) * sizeof(int));
    int* full = (int*)malloc((n + 2) * sizeof(int));
    int* dearest = (int*)calloc(n + 2, sizeof(int));
    Order* order = (Order*)malloc(n * sizeof(Order));
    for (int i = 0; i < n; i++) {
        day[i] = due[i] < n ? due[i] : n;
        order[i].price = price[i];
        order[i].id = i;
    }
    for (int t = 0; t <= n; t++) free_day[t] = t;
    qsort(order, n, sizeof(Order), by_price);
    for (int k = 0; k < n; k++) {
        int i = order[k].id, x = day[i];
        while (free_day[x] != x) {
            free_day[x] = free_day[free_day[x]];
            x = free_day[x];
        }
        if (x) {
            chosen[i] = 1;
            free_day[x] = x - 1;
        }
    }
    for (int t = 0; t < n + 2; t++) least[t] = 1000000000;
    for (int i = 0; i < n; i++) {
        if (!chosen[i]) continue;
        cnt[day[i]]++;
        if (price[i] < least[day[i]]) least[day[i]] = price[i];
    }
    for (int t = 1; t <= n; t++) {
        cnt[t] += cnt[t - 1];
        if (least[t - 1] < least[t]) least[t] = least[t - 1];
    }
    full[n + 1] = n + 1;
    for (int t = n; t >= 1; t--) full[t] = cnt[t] == t ? t : full[t + 1];
    for (int i = 0; i < n; i++) {
        if (chosen[i]) continue;
        int f = full[day[i]];
        if (price[i] > dearest[f]) dearest[f] = price[i];
    }
    for (int t = n; t >= 1; t--) {
        if (dearest[t + 1] > dearest[t]) dearest[t] = dearest[t + 1];
    }
    for (int i = 0; i < n; i++) result[i] = chosen[i] ? dearest[day[i]] : least[full[day[i]]];
    free(day);
    free(chosen);
    free(free_day);
    free(cnt);
    free(least);
    free(full);
    free(dearest);
    free(order);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* due = (int*)malloc(n * sizeof(int));
    int* price = (int*)malloc(n * sizeof(int));
    int* result = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &due[i], &price[i]);
    lowest_prices(n, due, price, result);
    for (int i = 0; i < n; i++) printf("%d%c", result[i], i + 1 < n ? ' ' : '\n');
    free(due);
    free(price);
    free(result);
    return 0;
}
