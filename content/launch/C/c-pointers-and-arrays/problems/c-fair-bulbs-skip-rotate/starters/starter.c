#include <stdio.h>
#include <stdlib.h>

void spin(int *first, int m, int d, long long k) {
    // TODO: your code here
}

int main(void) {
    static int a[100000];
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < n; i++)
        if (scanf("%d", &a[i]) != 1) return 0;
    while (q--) {
        int s, d, m;
        long long k;
        if (scanf("%d %d %d %lld", &s, &d, &m, &k) != 4) return 0;
        spin(a + s - 1, m, d, k);
    }
    for (int i = 0; i < n; i++) printf("%d%c", a[i], i + 1 < n ? ' ' : '\n');
    return 0;
}
