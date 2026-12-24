#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long best_pay(int n, const int* m, const int* e) {
    long long freeDay = 0, late = 0;
    for (int i = 0; i < n; i++) {
        long long top = freeDay > late ? freeDay : late;
        long long nfree = freeDay + m[i] > top ? freeDay + m[i] : top;
        late = top + e[i];
        freeDay = nfree;
    }
    return freeDay > late ? freeDay : late;
}

int main(void) {
    static int m[100000], e[100000];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &m[i]);
    for (int i = 0; i < n; i++) scanf("%d", &e[i]);
    printf("%lld\n", best_pay(n, m, e));
    return 0;
}
