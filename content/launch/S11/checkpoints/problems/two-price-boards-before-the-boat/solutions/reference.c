#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}

static int possible(int n, const int* parent, const char* who, const int* price, int bar) {
    int* need = (int*)calloc(n + 1, sizeof(int));
    int* total_need = (int*)calloc(n + 1, sizeof(int));
    int* least = (int*)calloc(n + 1, sizeof(int));
    int* lost = (int*)calloc(n + 1, sizeof(int));
    int* cost = (int*)calloc(n + 1, sizeof(int));
    char* win = (char*)calloc(n + 1, 1);
    char* open = (char*)calloc(n + 1, 1);
    int total = 0, found = 0;
    for (int v = 1; v <= n; v++) least[v] = n + 1;
    for (int v = n; v >= 1; v--) {
        if (who[v - 1] == 'M') {
            win[v] = price[v] >= bar;
            need[v] = 1;
            total += win[v];
        } else if (who[v - 1] == 'H') {
            win[v] = lost[v] == 0;
            need[v] = total_need[v];
        } else {
            need[v] = least[v];
            win[v] = least[v] <= n;
        }
        if (v == 1) continue;
        int p = parent[v];
        if (win[v]) {
            total_need[p] += need[v];
            if (need[v] < least[p]) least[p] = need[v];
        } else {
            lost[p]++;
        }
    }
    found = win[1];
    open[1] = 1;
    for (int v = 2; v <= n && !found; v++) {
        int p = parent[v];
        if (!open[p] || win[v] || (who[p - 1] == 'H' && lost[p] > 1)) continue;
        int c = cost[p] + (who[p - 1] == 'H' ? total_need[p] : 0);
        open[v] = 1;
        cost[v] = c;
        if (who[v - 1] == 'M' && c < total) found = 1;
    }
    free(need); free(total_need); free(least); free(lost); free(cost); free(win); free(open);
    return found;
}

/* parent and price are used from index 1; who[i - 1] is the letter of point i. */
int best_price(int n, const int* parent, const char* who, const int* price) {
    int* values = (int*)calloc(n, sizeof(int));
    int docks = 0;
    for (int v = 1; v <= n; v++)
        if (who[v - 1] == 'M') values[docks++] = price[v];
    qsort(values, docks, sizeof(int), by_value);
    int lo = 0, hi = docks - 1;
    while (lo < hi) {
        int mid = (lo + hi + 1) / 2;
        if (possible(n, parent, who, price, values[mid]))
            lo = mid;
        else
            hi = mid - 1;
    }
    int answer = values[lo];
    free(values);
    return answer;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* price = (int*)calloc(n + 1, sizeof(int));
    char* who = (char*)calloc(n + 2, 1);
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    scanf("%s", who);
    for (int i = 1; i <= n; i++) scanf("%d", &price[i]);
    printf("%d\n", best_price(n, parent, who, price));
    free(parent);
    free(price);
    free(who);
    return 0;
}
