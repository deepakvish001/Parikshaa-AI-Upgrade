#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long fewest_cables(int n, const long long* a) {
    long long rises = 0, top = 0;
    for (int i = 0; i < n; i++) {
        long long step = a[i] - a[(i + n - 1) % n];
        if (step > 0) rises += step;
        if (a[i] > top) top = a[i];
    }
    return rises > top ? rises : top;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* a = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    printf("%lld\n", fewest_cables(n, a));
    free(a);
    return 0;
}
