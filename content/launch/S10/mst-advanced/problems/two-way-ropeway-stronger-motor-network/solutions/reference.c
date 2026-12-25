#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int parentOf[40005];
static int root(int x) {
    while (parentOf[x] != x) x = parentOf[x] = parentOf[parentOf[x]];
    return x;
}
static int by_key(const void* p, const void* q) {
    long long a = *(const long long*)p, b = *(const long long*)q;
    return (a > b) - (a < b);
}
/* a[0], b[0] belong to the first station. Return the smallest total cost. */
long long ropeway_cost(int n, const int* a, const int* b) {
    const long long INF = 1LL << 60;
    static long long keys[40005], cost[40005];
    static int order[40005], comp[40005], mate[40005];
    for (int i = 0; i < n; i++) {
        keys[i] = ((long long)(a[i] - b[i]) + 1000000000LL) * 100000 + i;
        parentOf[i] = i;
    }
    qsort(keys, n, sizeof(long long), by_key);
    for (int k = 0; k < n; k++) order[k] = (int)(keys[k] % 100000);
    long long total = 0;
    int left = n - 1;
    while (left > 0) {
        for (int i = 0; i < n; i++) {
            comp[i] = root(i);
            cost[i] = INF;
        }
        for (int side = 0; side < 2; side++) {
            const int* gain = side ? a : b;
            const int* own = side ? b : a;
            long long v1 = INF, v2 = INF;
            int i1 = 0, i2 = 0, g1 = -1;
            for (int k = 0; k < n; k++) {
                int i = order[side ? n - 1 - k : k], g = comp[i];
                long long x = gain[i];
                if (x < v1) {
                    if (g != g1) { v2 = v1; i2 = i1; }
                    v1 = x; i1 = i; g1 = g;
                } else if (x < v2 && g != g1) {
                    v2 = x; i2 = i;
                }
                long long value = (g != g1 ? v1 : v2) + own[i];
                if (value < cost[g]) {
                    cost[g] = value;
                    mate[g] = g != g1 ? i1 : i2;
                }
            }
        }
        for (int g = 0; g < n; g++)
            if (comp[g] == g) {
                int x = root(g), y = root(mate[g]);
                if (x != y) {
                    parentOf[x] = y;
                    total += cost[g];
                    left--;
                }
            }
    }
    return total;
}

int main(void) {
    static int a[40005], b[40005];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < n; i++) scanf("%d", &b[i]);
    printf("%lld\n", ropeway_cost(n, a, b));
    return 0;
}
