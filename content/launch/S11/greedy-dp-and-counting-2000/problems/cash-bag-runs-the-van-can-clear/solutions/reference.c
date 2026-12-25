#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int key, heavy, i; } Bag;
static int by_key(const void* p, const void* q) { const Bag* a = p; const Bag* b = q; if (a->key != b->key) return a->key < b->key ? -1 : 1; return a->heavy - b->heavy; }
static int opened[1 << 17], closed[1 << 17], matched[1 << 17];
static void put(int node, int light, int present) {
    opened[node] = light ? present : 0;
    closed[node] = light ? 0 : present;
    for (node >>= 1; node; node >>= 1) {
        int a = 2 * node, b = a + 1;
        int m = opened[a] < closed[b] ? opened[a] : closed[b];
        opened[node] = opened[a] - m + opened[b];
        closed[node] = closed[a] + closed[b] - m;
        matched[node] = matched[a] + matched[b] + m;
    }
}
long long count_runs(int n, int C, int K, const int* w) {
    Bag* bags = (Bag*)malloc(n * sizeof(Bag));
    for (int i = 0; i < n; i++) {
        int heavy = 2LL * w[i] > C;
        bags[i] = (Bag){heavy ? C - w[i] : w[i], heavy, i};
    }
    qsort(bags, n, sizeof(Bag), by_key);
    int* place = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) place[bags[i].i] = i;
    int size = 1;
    while (size < n) size *= 2;
    long long total = 0;
    int left = 0;
    for (int right = 0; right < n; right++) {
        put(size + place[right], 2LL * w[right] <= C, 1);
        while (matched[1] + closed[1] + (opened[1] + 1) / 2 > K) {
            put(size + place[left], 2LL * w[left] <= C, 0);
            left++;
        }
        total += right - left + 1;
    }
    free(bags);
    free(place);
    return total;
}

int main(void) {
    int n, C, K;
    if (scanf("%d %d %d", &n, &C, &K) != 3) return 0;
    int* w = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &w[i]);
    printf("%lld\n", count_runs(n, C, K, w));
    free(w);
    return 0;
}
