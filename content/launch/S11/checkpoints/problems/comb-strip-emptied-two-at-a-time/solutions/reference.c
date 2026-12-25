#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long drops_to_add(int n, const long long* a) {
    long long sips = 0, last = 0, total = 0;
    for (int i = 0; i + 1 < n; i++) {
        last = a[i] > last ? a[i] - last : 0;
        sips += last;
    }
    if (a[n - 1] > last) sips += a[n - 1] - last;
    for (int i = 0; i < n; i++) total += a[i];
    return 2 * sips - total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* a = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    printf("%lld\n", drops_to_add(n, a));
    free(a);
    return 0;
}
