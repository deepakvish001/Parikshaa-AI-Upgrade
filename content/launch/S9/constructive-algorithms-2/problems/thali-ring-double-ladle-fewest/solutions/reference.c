#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* p, const void* q) {
    long long a = *(const long long*)p, b = *(const long long*)q;
    return a < b ? -1 : a > b;
}

/* Fill x (0-based); return 0 when no values work. */
int ladle_plan(int n, const long long* a, const long long* b, long long* x) {
    static long long c[30005], marks[30005];
    long long last = 0, t;
    for (int i = 0; i < n; i++) {
        last = b[i] - a[i] - last;
        c[i] = last;
    }
    if (n % 2 == 1) {
        if (c[n - 1] % 2 != 0) return 0;
        t = c[n - 1] / 2;
    } else {
        if (c[n - 1] != 0) return 0;
        for (int i = 0; i < n; i++) marks[i] = i % 2 == 0 ? c[i] : -c[i];
        qsort(marks, n, sizeof(long long), by_value);
        t = marks[n / 2];
    }
    for (int i = 0; i < n; i++) x[i] = i % 2 == 0 ? c[i] - t : c[i] + t;
    return 1;
}

int main(void) {
    static long long a[30005], b[30005], x[30005];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    for (int i = 0; i < n; i++) scanf("%lld", &b[i]);
    if (!ladle_plan(n, a, b, x)) {
        puts("NO");
        return 0;
    }
    puts("YES");
    for (int i = 0; i < n; i++) printf("%lld%c", x[i], i + 1 < n ? ' ' : '\n');
    return 0;
}
