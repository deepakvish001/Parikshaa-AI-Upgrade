#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long v; int i; } Item;
static int down(const void* x, const void* y) {
    long long a = ((const Item*)x)->v, b = ((const Item*)y)->v;
    return (a < b) - (a > b);
}

/* Writes the best total a / total b in lowest terms into p_out and q_out. */
void best_rate(int n, int k, int c, const int* s, const int* a, const int* b, long long* p_out, long long* q_out) {
    long long p = 0, q = 1;
    Item* order = (Item*)malloc(n * sizeof(Item));
    int* used = (int*)malloc((n + 1) * sizeof(int));
    while (1) {
        for (int i = 0; i < n; i++) {
            order[i].v = a[i] * q - b[i] * p;
            order[i].i = i;
        }
        qsort(order, n, sizeof(Item), down);
        memset(used, 0, (n + 1) * sizeof(int));
        long long cases = 0, hours = 0;
        int left = k;
        for (int j = 0; j < n && left > 0; j++) {
            int i = order[j].i;
            if (used[s[i]] < c) {
                used[s[i]]++;
                cases += a[i];
                hours += b[i];
                left--;
            }
        }
        if (cases * q - hours * p <= 0) break;
        long long x = cases, y = hours;
        while (y != 0) {
            long long r = x % y;
            x = y;
            y = r;
        }
        p = cases / x;
        q = hours / x;
    }
    *p_out = p;
    *q_out = q;
    free(order);
    free(used);
}

int main(void) {
    int n, k, c;
    if (scanf("%d %d %d", &n, &k, &c) != 3) return 0;
    int* s = (int*)malloc(n * sizeof(int));
    int* a = (int*)malloc(n * sizeof(int));
    int* b = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d %d", &s[i], &a[i], &b[i]);
    long long p, q;
    best_rate(n, k, c, s, a, b, &p, &q);
    printf("%lld %lld\n", p, q);
    return 0;
}
