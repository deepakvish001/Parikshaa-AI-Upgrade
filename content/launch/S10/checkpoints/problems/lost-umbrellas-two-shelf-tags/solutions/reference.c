#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int root(int* parent, int v) {
    while (parent[v] != v) {
        parent[v] = parent[parent[v]];
        v = parent[v];
    }
    return v;
}
/* Umbrella i goes to shelf a[i] or b[i]. Return the number of ways modulo 1000000007. */
long long count_placings(int m, int n, const int* a, const int* b) {
    int* parent = (int*)calloc(m + 1, sizeof(int));
    int* shelves = (int*)calloc(m + 1, sizeof(int));
    int* items = (int*)calloc(m + 1, sizeof(int));
    int* selfed = (int*)calloc(m + 1, sizeof(int));
    for (int v = 0; v <= m; v++) {
        parent[v] = v;
        shelves[v] = 1;
    }
    for (int i = 0; i < n; i++) {
        int x = root(parent, a[i]), y = root(parent, b[i]);
        if (x != y) {
            if (shelves[x] < shelves[y]) {
                int t = x;
                x = y;
                y = t;
            }
            parent[y] = x;
            shelves[x] += shelves[y];
            items[x] += items[y];
            selfed[x] |= selfed[y];
        }
        items[x] += 1;
        if (a[i] == b[i]) selfed[x] = 1;
    }
    long long ways = 1;
    for (int v = 1; v <= m; v++) {
        if (root(parent, v) != v) continue;
        if (items[v] > shelves[v]) {
            ways = 0;
            break;
        }
        if (items[v] < shelves[v]) ways = ways * shelves[v] % 1000000007;
        else if (!selfed[v]) ways = ways * 2 % 1000000007;
    }
    free(parent);
    free(shelves);
    free(items);
    free(selfed);
    return ways;
}

int main(void) {
    int m, n;
    if (scanf("%d %d", &m, &n) != 2) return 0;
    int* a = (int*)calloc(n, sizeof(int));
    int* b = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &a[i], &b[i]);
    printf("%lld\n", count_placings(m, n, a, b));
    free(a);
    free(b);
    return 0;
}
