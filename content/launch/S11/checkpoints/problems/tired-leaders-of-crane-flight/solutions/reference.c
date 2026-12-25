#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    const long long* p = (const long long*)a;
    const long long* r = (const long long*)b;
    return (p[0] > r[0]) - (p[0] < r[0]);
}

static long long minutes(int n, const long long* plain, const long long* square, const long long (*w)[2], long long r) {
    int low = 0, high = n;
    while (low < high) {
        int mid = (low + high) / 2;
        if (w[mid][0] <= r) low = mid + 1;
        else high = mid;
    }
    return square[low] + r * (plain[n] - plain[low]) - (n - low) * (r * (r - 1) / 2);
}
/* s[i] is the strength of crane i + 1, t[j] a minute. Write the q leaders into out, -1 after the flight. */
void leaders(int n, int q, const long long* s, const long long* t, int* out) {
    long long (*w)[2] = malloc(n * sizeof(*w));
    long long (*asks)[3] = malloc(q * sizeof(*asks));
    long long* plain = calloc(n + 1, sizeof(long long));
    long long* square = calloc(n + 1, sizeof(long long));
    long long* num = calloc(n + 1, sizeof(long long));
    long long* total = calloc(n + 1, sizeof(long long));
    for (int i = 0; i < n; i++) {
        w[i][0] = s[i];
        w[i][1] = i;
        for (int k = i + 1; k <= n; k += k & -k) {
            num[k]++;
            total[k] += s[i];
        }
    }
    qsort(w, n, sizeof(*w), by_value);
    for (int i = 0; i < n; i++) {
        plain[i + 1] = plain[i] + w[i][0];
        square[i + 1] = square[i] + w[i][0] * (w[i][0] + 1) / 2;
    }
    int m = 0;
    for (int j = 0; j < q; j++) {
        out[j] = -1;
        if (t[j] > square[n]) continue;
        long long low = 1, high = w[n - 1][0];
        while (low < high) {
            long long mid = (low + high) / 2;
            if (minutes(n, plain, square, (const long long (*)[2])w, mid) >= t[j]) high = mid;
            else low = mid + 1;
        }
        asks[m][0] = low;
        asks[m][1] = t[j] - minutes(n, plain, square, (const long long (*)[2])w, low - 1);
        asks[m][2] = j;
        m++;
    }
    qsort(asks, m, sizeof(*asks), by_value);
    int removed = 0, top = 1;
    while (top * 2 <= n) top *= 2;
    for (int a = 0; a < m; a++) {
        long long r = asks[a][0], rest = asks[a][1];
        while (w[removed][0] < r) {
            for (int k = (int)w[removed][1] + 1; k <= n; k += k & -k) {
                num[k]--;
                total[k] -= w[removed][0];
            }
            removed++;
        }
        int pos = 0;
        for (int step = top; step; step >>= 1) {
            if (pos + step > n) continue;
            long long here = total[pos + step] - num[pos + step] * (r - 1);
            if (here < rest) {
                pos += step;
                rest -= here;
            }
        }
        out[asks[a][2]] = pos + 1;
    }
    free(w);
    free(asks);
    free(plain);
    free(square);
    free(num);
    free(total);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    long long* s = malloc(n * sizeof(long long));
    long long* t = malloc(q * sizeof(long long));
    int* out = malloc(q * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%lld", &s[i]);
    for (int j = 0; j < q; j++) scanf("%lld", &t[j]);
    leaders(n, q, s, t, out);
    for (int j = 0; j < q; j++) printf("%d%c", out[j], j + 1 < q ? ' ' : '\n');
    free(s);
    free(t);
    free(out);
    return 0;
}
