#include <stdio.h>
#include <stdlib.h>
#include <string.h>

void cheapest_feast(int n, int P, const int* plates, const int* cost, int* money, int* got) {
    static int low[20005];
    int top = 0;
    for (int i = 0; i < n; i++)
        if (plates[i] > top) top = plates[i];
    top += P;
    int INF = 1000000000;
    for (int t = 1; t <= top; t++) low[t] = INF;
    low[0] = 0;
    for (int i = 0; i < n; i++)
        for (int total = top; total >= plates[i]; total--)
            if (low[total - plates[i]] + cost[i] < low[total]) low[total] = low[total - plates[i]] + cost[i];
    int best = INF, count = -1;
    for (int total = P; total <= top; total++)
        if (low[total] < INF && low[total] <= best) {
            best = low[total];
            count = total;
        }
    *money = count < 0 ? -1 : best;
    *got = count;
}

int main(void) {
    int n, P, plates[100], cost[100], money, got;
    if (scanf("%d %d", &n, &P) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d %d", &plates[i], &cost[i]);
    cheapest_feast(n, P, plates, cost, &money, &got);
    printf("%d %d\n", money, got);
    return 0;
}
