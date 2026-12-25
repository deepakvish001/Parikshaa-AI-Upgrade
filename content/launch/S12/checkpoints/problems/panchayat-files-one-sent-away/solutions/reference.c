#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long t, c, h;
} File;

static int by_ratio(const void* a, const void* b) {
    const File* x = a;
    const File* y = b;
    long long d = x->t * y->c - y->t * x->c;
    return (d > 0) - (d < 0);
}

long long least_loss(int n, const long long* t, const long long* c, const long long* h) {
    File* f = malloc(n * sizeof(File));
    long long later = 0;
    for (int i = 0; i < n; i++) {
        f[i].t = t[i];
        f[i].c = c[i];
        f[i].h = h[i];
        later += c[i];
    }
    qsort(f, n, sizeof(File), by_ratio);
    long long clock = 0, total = 0, gain = 0;
    for (int i = 0; i < n; i++) {
        clock += f[i].t;
        later -= f[i].c;
        total += f[i].c * clock;
        long long here = f[i].c * clock + f[i].t * later - f[i].h;
        if (here > gain) gain = here;
    }
    free(f);
    return total - gain;
}

static long long ta[30005], ca[30005], ha[30005];

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%lld %lld %lld", &ta[i], &ca[i], &ha[i]);
    printf("%lld\n", least_loss(n, ta, ca, ha));
    return 0;
}
