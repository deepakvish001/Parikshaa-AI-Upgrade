#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* gas is indexed 1..n. Returns the smallest total cost. */
long long cheapest_clearing(int n, int k, long long setup, const int* price, const int* gas) {
    long long* cost = (long long*)calloc(n + 1, sizeof(long long));
    int* wait = (int*)malloc((size_t)(k + 1) * n * sizeof(int));
    int seen[12] = {0}, recent[12], order[12], head[13] = {0}, tail[13] = {0};
    for (int g = 0; g < k; g++) recent[g] = g;
    for (int i = 1; i <= n; i++) {
        int now = gas[i], used = 0;
        for (int t = 0; t < k; t++) if (now >> recent[t] & 1) order[used++] = recent[t], seen[recent[t]] = i;
        for (int t = 0; t < k; t++) if (!(now >> recent[t] & 1)) order[used++] = recent[t];
        memcpy(recent, order, k * sizeof(int));
        long long best = -1;
        for (int f = 0; f <= k; f++) {
            long long rate = price[f];
            int* q = wait + (size_t)f * n;
            long long key = cost[i - 1] - rate * (i - 1);
            while (tail[f] > head[f] && cost[q[tail[f] - 1]] - rate * q[tail[f] - 1] >= key) tail[f]--;
            q[tail[f]++] = i - 1;
            int left = f < k ? seen[recent[f]] : 0;
            while (head[f] < tail[f] && q[head[f]] < left) head[f]++;
            if (head[f] == tail[f]) continue;
            int j = q[head[f]];
            long long total = cost[j] + rate * (i - j);
            if (best < 0 || total < best) best = total;
        }
        cost[i] = best + setup;
    }
    long long answer = cost[n];
    free(cost);
    free(wait);
    return answer;
}

int main(void) {
    int n, k, price[13];
    long long setup;
    if (scanf("%d %d %lld", &n, &k, &setup) != 3) return 0;
    for (int f = 0; f <= k; f++) scanf("%d", &price[f]);
    int* gas = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &gas[i]);
    printf("%lld\n", cheapest_clearing(n, k, setup, price, gas));
    free(gas);
    return 0;
}
