#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static void add(long long* tree, int n, int i, long long delta) {
    for (; i <= n; i += i & -i) tree[i] += delta;
}

static long long prefix(const long long* tree, int i) {
    long long total = 0;
    for (; i; i &= i - 1) total += tree[i];
    return total;
}

/* Plan k (1..m) is (p[k], h[k], x[k]); question j is (v[j], l[j], r[j]). Write the answers. */
void plan_totals(int n, const int* load, int m, const int* p, const int* h, const int* x,
                 int q, const int* v, const int* l, const int* r, long long* answer) {
    /* TODO: your code here */
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
