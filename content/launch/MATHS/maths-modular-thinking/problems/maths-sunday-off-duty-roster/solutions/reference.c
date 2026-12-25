#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* out[i] receives the monitor on duty on days[i], 0 on a Sunday. */
void duty_students(long long n, long long w, const long long* days, int q, long long* out) {
    for (int i = 0; i < q; i++) {
        long long day = days[i];
        long long sundays = (day + w - 1) / 7;
        out[i] = 0;
        if ((day + w - 1) % 7 != 0) out[i] = (day - sundays - 1) % n + 1;
    }
}

int main(void) {
    long long n, w;
    int q;
    if (scanf("%lld %lld %d", &n, &w, &q) != 3) return 0;
    long long* days = (long long*)malloc(q * sizeof(long long));
    long long* out = (long long*)malloc(q * sizeof(long long));
    for (int i = 0; i < q; i++) scanf("%lld", &days[i]);
    duty_students(n, w, days, q, out);
    for (int i = 0; i < q; i++) printf("%lld ", out[i]);
    printf("\n");
    free(days);
    free(out);
    return 0;
}
