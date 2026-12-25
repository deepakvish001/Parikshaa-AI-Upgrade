#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* d[i] is the distance of call i. Write fills, passed and left into out[0..2]. */
void tank_log(long long f, int n, const long long* d, long long* out) {
    long long left = f, fills = 0, passed = 0;
    for (int i = 0; i < n; i++) {
        long long need = 2 * d[i];
        if (need > f) {
            passed++;
        } else {
            if (need > left) {
                left = f;
                fills++;
            }
            left -= need;
        }
    }
    out[0] = fills;
    out[1] = passed;
    out[2] = left;
}

int main(void) {
    int n;
    long long f, out[3];
    if (scanf("%d %lld", &n, &f) != 2) return 0;
    long long* d = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &d[i]);
    tank_log(f, n, d, out);
    printf("%lld %lld %lld\n", out[0], out[1], out[2]);
    free(d);
    return 0;
}
