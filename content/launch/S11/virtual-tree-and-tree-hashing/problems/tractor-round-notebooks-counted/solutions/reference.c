#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef unsigned long long u64;

static u64 mix(u64 x) {
    x += 0x9E3779B97F4A7C15ULL;
    x = (x ^ (x >> 30)) * 0xBF58476D1CE4E5B9ULL;
    x = (x ^ (x >> 27)) * 0x94D049BB133111EBULL;
    return x ^ (x >> 31);
}

static int smaller(const void* a, const void* b) {
    u64 x = *(const u64*)a, y = *(const u64*)b;
    return x < y ? -1 : x > y;
}

long long count_records(int n, const int* parent) {
    const long long mod = 1000000007;
    long long* inverse = (long long*)calloc(n + 2, sizeof(long long));
    inverse[1] = 1;
    for (int i = 2; i <= n; i++) inverse[i] = (mod - mod / i) * inverse[mod % i] % mod;
    int* head = (int*)calloc(n + 1, sizeof(int));
    int* next = (int*)calloc(n + 1, sizeof(int));
    u64* name = (u64*)calloc(n + 1, sizeof(u64));
    u64* kids = (u64*)calloc(n + 1, sizeof(u64));
    for (int v = 2; v <= n; v++) next[v] = head[parent[v]], head[parent[v]] = v;
    long long ways = 1;
    for (int v = n; v >= 1; v--) {
        int m = 0;
        for (int c = head[v]; c; c = next[c]) kids[m++] = name[c];
        qsort(kids, m, sizeof(u64), smaller);
        u64 code = 1;
        int run = 0;
        for (int i = 0; i < m; i++) {
            run = i && kids[i] == kids[i - 1] ? run + 1 : 1;
            ways = ways * (i + 1) % mod * inverse[run] % mod;
            code = mix(code * 1000003ULL + kids[i]);
        }
        name[v] = mix(code);
    }
    free(inverse), free(head), free(next), free(name), free(kids);
    return ways;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* parent = (int*)calloc(n + 1, sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    printf("%lld\n", count_records(n, parent));
    free(parent);
    return 0;
}
