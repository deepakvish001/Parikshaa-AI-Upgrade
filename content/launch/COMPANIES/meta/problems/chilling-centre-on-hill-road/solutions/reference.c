#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long key, x, w;
} Farm;

static void push(Farm* h, int* n, Farm f) {
    int i = (*n)++;
    while (i > 0 && h[(i - 1) / 2].key > f.key) {
        h[i] = h[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    h[i] = f;
}

static Farm pop(Farm* h, int* n) {
    Farm top = h[0];
    Farm last = h[--(*n)];
    int i = 0;
    for (;;) {
        int c = 2 * i + 1;
        if (c >= *n) break;
        if (c + 1 < *n && h[c + 1].key < h[c].key) c++;
        if (h[c].key >= last.key) break;
        h[i] = h[c];
        i = c;
    }
    h[i] = last;
    return top;
}

/* farm i is at xs[i] with ws[i] cans. Fill p[i]; return the sum of all the daily costs. */
long long centre_report(long long a, long long b, int q, const long long* xs, const long long* ws, long long* p) {
    long long total = 0;
    Farm* low = (Farm*)malloc(q * sizeof(Farm));
    Farm* high = (Farm*)malloc(q * sizeof(Farm));
    int nl = 0, nh = 0;
    long long low_cans = 0, low_sum = 0, high_cans = 0, high_sum = 0;
    for (int i = 0; i < q; i++) {
        long long x = xs[i], w = ws[i];
        Farm farm = {0, x, w};
        if (nl > 0 && x <= low[0].x) {
            farm.key = -x;
            push(low, &nl, farm);
            low_cans += w;
            low_sum += x * w;
        } else {
            farm.key = x;
            push(high, &nh, farm);
            high_cans += w;
            high_sum += x * w;
        }
        long long need_cans = b * (low_cans + high_cans);
        while ((a + b) * low_cans < need_cans) {
            Farm f = pop(high, &nh);
            f.key = -f.x;
            push(low, &nl, f);
            low_cans += f.w;
            low_sum += f.x * f.w;
            high_cans -= f.w;
            high_sum -= f.x * f.w;
        }
        while ((a + b) * (low_cans - low[0].w) >= need_cans) {
            Farm f = pop(low, &nl);
            f.key = f.x;
            push(high, &nh, f);
            low_cans -= f.w;
            low_sum -= f.x * f.w;
            high_cans += f.w;
            high_sum += f.x * f.w;
        }
        p[i] = low[0].x;
        total += a * (p[i] * low_cans - low_sum) + b * (high_sum - p[i] * high_cans);
    }
    free(low);
    free(high);
    return total;
}

int main(void) {
    int q;
    long long a, b;
    if (scanf("%d %lld %lld", &q, &a, &b) != 3) return 0;
    long long* xs = (long long*)malloc(q * sizeof(long long));
    long long* ws = (long long*)malloc(q * sizeof(long long));
    long long* p = (long long*)malloc(q * sizeof(long long));
    for (int i = 0; i < q; i++) scanf("%lld %lld", &xs[i], &ws[i]);
    long long total = centre_report(a, b, q, xs, ws, p);
    for (int i = 0; i < q; i++) printf("%lld\n", p[i]);
    printf("%lld\n", total);
    return 0;
}
