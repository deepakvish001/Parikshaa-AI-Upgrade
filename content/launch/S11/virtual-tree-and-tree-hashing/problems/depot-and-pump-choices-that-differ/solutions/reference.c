#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef unsigned long long u64;

typedef struct {
    u64 code;
    long long places;
} Branch;

static u64 mix(u64 x) {
    x += 0x9E3779B97F4A7C15ULL;
    x = (x ^ (x >> 30)) * 0xBF58476D1CE4E5B9ULL;
    x = (x ^ (x >> 27)) * 0x94D049BB133111EBULL;
    return x ^ (x >> 31);
}

static int by_code(const void* a, const void* b) {
    u64 x = ((const Branch*)a)->code, y = ((const Branch*)b)->code;
    return x < y ? -1 : x > y;
}

long long count_choices(int n, const int* a, const int* b) {
    static int head[60005], nxt[120010], to[120010], above[60005], order[60005];
    static u64 down[60005], up[60005];
    static long long downPlaces[60005], upPlaces[60005];
    static Branch around[60005], depots[60005];
    int m = 0;
    for (int v = 0; v <= n; v++) head[v] = -1;
    for (int i = 0; i + 1 < n; i++) {
        to[m] = b[i], nxt[m] = head[a[i]], head[a[i]] = m++;
        to[m] = a[i], nxt[m] = head[b[i]], head[b[i]] = m++;
    }
    order[0] = 1;
    above[1] = 0;
    for (int i = 0, tail = 1; i < tail; i++) {
        int v = order[i];
        for (int e = head[v]; e >= 0; e = nxt[e])
            if (to[e] != above[v]) above[to[e]] = v, order[tail++] = to[e];
    }
    for (int i = n - 1; i >= 0; i--) {
        int v = order[i], k = 0;
        u64 code = 1;
        for (int e = head[v]; e >= 0; e = nxt[e]) {
            int c = to[e];
            if (c != above[v]) code += mix(down[c]), around[k].code = down[c], around[k++].places = downPlaces[c];
        }
        qsort(around, k, sizeof(Branch), by_code);
        long long places = 1;
        for (int j = 0; j < k; j++)
            if (!j || around[j].code != around[j - 1].code) places += around[j].places;
        down[v] = code;
        downPlaces[v] = places;
    }
    for (int i = 0; i < n; i++) {
        int v = order[i], k = 0;
        for (int e = head[v]; e >= 0; e = nxt[e]) {
            int c = to[e];
            if (c != above[v]) around[k].code = down[c], around[k++].places = downPlaces[c];
        }
        if (v != 1) around[k].code = up[v], around[k++].places = upPlaces[v];
        qsort(around, k, sizeof(Branch), by_code);
        u64 whole = 1;
        long long total = 0;
        for (int j = 0; j < k; j++) {
            whole += mix(around[j].code);
            if (!j || around[j].code != around[j - 1].code) total += around[j].places;
        }
        depots[i].code = whole;
        depots[i].places = total;
        for (int e = head[v]; e >= 0; e = nxt[e]) {
            int c = to[e];
            if (c == above[v]) continue;
            int low = 0, high = k;
            while (low < high) {
                int mid = (low + high) / 2;
                if (around[mid].code < down[c]) low = mid + 1;
                else high = mid;
            }
            int alone = low + 1 == k || around[low + 1].code != down[c];
            up[c] = whole - mix(down[c]);
            upPlaces[c] = 1 + total - (alone ? downPlaces[c] : 0);
        }
    }
    qsort(depots, n, sizeof(Branch), by_code);
    long long ways = 0;
    for (int j = 0; j < n; j++)
        if (!j || depots[j].code != depots[j - 1].code) ways += depots[j].places;
    return ways;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    static int a[60005], b[60005];
    for (int i = 0; i + 1 < n; i++) scanf("%d %d", &a[i], &b[i]);
    printf("%lld\n", count_choices(n, a, b));
    return 0;
}
