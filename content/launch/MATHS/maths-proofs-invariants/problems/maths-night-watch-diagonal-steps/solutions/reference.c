#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* entry i is (t[i], x[i], y[i]). Return the 1-based number of the first impossible one, or 0. */
int first_wrong(int n, const long long* t, const long long* x, const long long* y) {
    long long last_t = 0, last_x = 0, last_y = 0;
    for (int i = 0; i < n; i++) {
        long long d = t[i] - last_t;
        long long dx = llabs(x[i] - last_x);
        long long dy = llabs(y[i] - last_y);
        if (dx > d || dy > d || (d - dx) % 2 || (d - dy) % 2) return i + 1;
        last_t = t[i];
        last_x = x[i];
        last_y = y[i];
    }
    return 0;
}

int main(void) {
    static long long t[20005], x[20005], y[20005];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%lld %lld %lld", &t[i], &x[i], &y[i]);
    printf("%d\n", first_wrong(n, t, x, y));
    return 0;
}
