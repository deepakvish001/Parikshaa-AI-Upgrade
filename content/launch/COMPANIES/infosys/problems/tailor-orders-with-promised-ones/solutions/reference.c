#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int d, dead, m; } Order;
int heapv[90005], heapn = 0;

int byDead(const void* a, const void* b) {
    int x = ((const Order*)a)->dead, y = ((const Order*)b)->dead;
    return (x > y) - (x < y);
}

void push(int v) {
    int i = heapn++;
    while (i > 0 && heapv[(i - 1) / 2] < v) { heapv[i] = heapv[(i - 1) / 2]; i = (i - 1) / 2; }
    heapv[i] = v;
}

int pop(void) {
    int top = heapv[0], v = heapv[--heapn], i = 0;
    while (2 * i + 1 < heapn) {
        int c = 2 * i + 1;
        if (c + 1 < heapn && heapv[c + 1] > heapv[c]) c++;
        if (heapv[c] <= v) break;
        heapv[i] = heapv[c];
        i = c;
    }
    heapv[i] = v;
    return top;
}

int plan_orders(int n, Order* a, long long* total) {
    qsort(a, n, sizeof(Order), byDead);
    long long time = 0;
    int accepted = 0;
    for (int i = 0; i < n; i++) {
        time += a[i].d;
        accepted++;
        if (!a[i].m) push(a[i].d);  // viz: take
        while (time > a[i].dead) {
            if (heapn == 0) return -1;
            time -= pop();          // viz: drop
            accepted--;
        }
    }
    *total = time;
    return accepted;
}

Order orders[90005];

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d %d %d", &orders[i].d, &orders[i].dead, &orders[i].m);
    long long total = 0;
    int c = plan_orders(n, orders, &total);
    if (c < 0) printf("-1\n");
    else printf("%d %lld\n", c, total);
    return 0;
}
