#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long direction_key(long long dx, long long dy) {
    long long a = llabs(dx), b = llabs(dy);
    while (b != 0) {
        long long t = a % b;
        a = b;
        b = t;
    }
    dx /= a;
    dy /= a;
    int turns = 0;
    while (!(dx > 0 && dy >= 0)) {
        long long t = dx;
        dx = dy;
        dy = -t;
        turns ^= 1;
    }
    return (dx << 32) | (dy << 1) | turns;
}

static int by_key(const void* p, const void* q) {
    long long a = *(const long long*)p, b = *(const long long*)q;
    return (a > b) - (a < b);
}

/* poles are (x[i], y[i]). Write the total, the best pole and its count into out. */
void right_corners(int n, const long long* x, const long long* y, long long* out) {
    long long total = 0, pole = 1, best = 0;
    long long* keys = (long long*)malloc(sizeof(long long) * n);
    for (int i = 0; i < n; i++) {
        int size = 0;
        for (int j = 0; j < n; j++)
            if (j != i) keys[size++] = direction_key(x[j] - x[i], y[j] - y[i]);
        qsort(keys, size, sizeof(long long), by_key);
        long long here = 0;
        int at = 0;
        while (at < size) {
            long long count_of[2] = {0, 0};
            int end = at;
            while (end < size && (keys[end] >> 1) == (keys[at] >> 1)) count_of[keys[end++] & 1]++;
            here += count_of[0] * count_of[1];
            at = end;
        }
        total += here;
        if (here > best) {
            best = here;
            pole = i + 1;
        }
    }
    out[0] = total;
    out[1] = pole;
    out[2] = best;
    free(keys);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* x = (long long*)malloc(sizeof(long long) * n);
    long long* y = (long long*)malloc(sizeof(long long) * n);
    for (int i = 0; i < n; i++) scanf("%lld %lld", &x[i], &y[i]);
    long long out[3];
    right_corners(n, x, y, out);
    printf("%lld %lld %lld\n", out[0], out[1], out[2]);
    free(x);
    free(y);
    return 0;
}
