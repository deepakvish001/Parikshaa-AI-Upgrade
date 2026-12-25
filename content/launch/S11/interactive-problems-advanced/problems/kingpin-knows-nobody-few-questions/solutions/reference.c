#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long edge_list[100005];
static int edge_count = 0;
static long long used = 0, limit_q = 0;

static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}

int ask(int a, int b) {
    if (++used > limit_q) {
        puts("Too many questions");
        exit(0);
    }
    long long key = a * 100000LL + b;
    return bsearch(&key, edge_list, edge_count, sizeof(long long), by_value) != NULL;
}

int find_kingpin(int n) {
    static int line[100010], out_by[50005];
    static char knew[50005];
    int head = 0, tail = 0;
    for (int i = 1; i <= n; i++) line[tail++] = i;
    while (tail - head > 1) {
        int a = line[head++];
        int b = line[head++];
        int w = a, lost = b;
        if (ask(a, b)) {
            w = b;
            lost = a;
            knew[lost] = 1;
        }
        out_by[lost] = w;
        line[tail++] = w;
    }
    int k = line[head];
    for (int x = 1; x <= n; x++) {
        if (x == k) continue;
        int met = out_by[x] == k;
        if (!(met && !knew[x]) && ask(k, x)) return -1;
        if (!(met && knew[x]) && !ask(x, k)) return -1;
    }
    return k;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < m; i++) {
        int a, b;
        if (scanf("%d %d", &a, &b) != 2) return 0;
        edge_list[edge_count++] = a * 100000LL + b;
    }
    qsort(edge_list, edge_count, sizeof(long long), by_value);
    int L = 0;
    while ((2 << L) <= n) L++;
    limit_q = 3LL * (n - 1) - L;
    printf("%d\n", find_kingpin(n));
    return 0;
}
