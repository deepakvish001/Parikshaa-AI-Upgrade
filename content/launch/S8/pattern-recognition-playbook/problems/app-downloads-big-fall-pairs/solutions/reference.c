#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long big_falls(int n, const int* a, int d) {
    const int size = 1000001;
    static int tree[1000002];
    long long total = 0;
    for (int seen = 0; seen < n; seen++) {
        int small = 0;
        int top = a[seen] + d + 1 < size ? a[seen] + d + 1 : size;
        for (int x = top; x > 0; x &= x - 1) small += tree[x];
        total += seen - small;
        for (int x = a[seen] + 1; x <= size; x += x & -x) tree[x]++;
    }
    return total;
}

int main(void) {
    static int a[100000];
    int n, d;
    if (scanf("%d %d", &n, &d) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", big_falls(n, a, d));
    return 0;
}
