#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static const int* heights;
static int later_first(const void* p, const void* q) {
    int x = *(const int*)p, y = *(const int*)q;
    if (heights[x] != heights[y]) return heights[x] > heights[y] ? -1 : 1;
    return x > y ? -1 : 1;
}

long long best_banner(int n, const int* h) {
    int* before = (int*)malloc(n * sizeof(int));
    int* after = (int*)malloc(n * sizeof(int));
    int* order = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) before[i] = i - 1, after[i] = i + 1, order[i] = i;
    heights = h;
    qsort(order, n, sizeof(int), later_first);
    long long best = 0;
    for (int k = 0; k < n; k++) {
        int j = order[k];
        int a = before[j], c = after[j];
        int aa = a >= 0 ? before[a] : -1;
        int cc = c < n ? after[c] : n;
        int first = c - aa - 1, second = cc - a - 1;
        if (first >= 2 && (long long)first * h[j] > best) best = (long long)first * h[j];
        if (second >= 2 && (long long)second * h[j] > best) best = (long long)second * h[j];
        if (a >= 0) after[a] = c;
        if (c < n) before[c] = a;
    }
    free(before);
    free(after);
    free(order);
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* h = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &h[i]);
    printf("%lld\n", best_banner(n, h));
    free(h);
    return 0;
}
