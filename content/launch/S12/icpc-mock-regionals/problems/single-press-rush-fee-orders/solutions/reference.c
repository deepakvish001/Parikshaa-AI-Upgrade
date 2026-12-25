#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int t, d, r, c;
} Job;

static int by_deadline(const void* a, const void* b) {
    int x = ((const Job*)a)->d, y = ((const Job*)b)->d;
    return (x > y) - (x < y);
}

static int price[30005], can[30005], held;

static void swap_at(int a, int b) {
    int p = price[a], q = can[a];
    price[a] = price[b];
    can[a] = can[b];
    price[b] = p;
    can[b] = q;
}

long long cheapest_rush(int n, Job* jobs) {
    qsort(jobs, n, sizeof(Job), by_deadline);
    long long now = 0, money = 0;
    held = 0;
    for (int i = 0; i < n; i++) {
        now += jobs[i].t;
        int at = held++;
        price[at] = jobs[i].c;
        can[at] = jobs[i].r;
        while (at > 0 && price[(at - 1) / 2] > price[at]) {
            swap_at(at, (at - 1) / 2);
            at = (at - 1) / 2;
        }
        while (now > jobs[i].d) {
            if (held == 0) return -1;
            long long cut = now - jobs[i].d;
            if (cut > can[0]) cut = can[0];
            now -= cut;
            money += cut * price[0];
            can[0] -= (int)cut;
            if (can[0] == 0) {
                held--;
                price[0] = price[held];
                can[0] = can[held];
                int v = 0;
                while (2 * v + 1 < held) {
                    int w = 2 * v + 1;
                    if (w + 1 < held && price[w + 1] < price[w]) w++;
                    if (price[w] >= price[v]) break;
                    swap_at(v, w);
                    v = w;
                }
            }
        }
    }
    return money;
}

int main(void) {
    static Job jobs[30005];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d %d %d %d", &jobs[i].t, &jobs[i].d, &jobs[i].r, &jobs[i].c);
    printf("%lld\n", cheapest_rush(n, jobs));
    return 0;
}
