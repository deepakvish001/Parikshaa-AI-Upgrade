#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long p, q, d, since;
} Line;

static long long down_div(long long a, long long b) {
    long long q = a / b;
    if (a % b != 0 && (a < 0) != (b < 0)) q--;
    return q;
}

static long long up_div(long long a, long long b) {
    return -down_div(-a, b);
}

/* Sum of floor((a * i + b) / m) for i = 0 .. n - 1. */
static long long floor_sum(long long n, long long m, long long a, long long b) {
    long long total = 0;
    while (1) {
        total += down_div(a, m) * (n * (n - 1) / 2) + down_div(b, m) * n;
        a -= down_div(a, m) * m;
        b -= down_div(b, m) * m;
        long long top = a * n + b;
        if (top < m) return total;
        n = top / m;
        b = top % m;
        long long t = m;
        m = a;
        a = t;
    }
}

static int by_slope(const void* x, const void* y) {
    const Line* a = (const Line*)x;
    const Line* b = (const Line*)y;
    if (a->p * b->d != b->p * a->d) return a->p * b->d > b->p * a->d ? -1 : 1;
    long long left = a->q * b->d, right = b->q * a->d;
    return (left > right) - (left < right);
}

/* Lower envelope of the lines (p * x + q) / d over low..high; returns how many are kept. */
static int envelope(Line* lines, int count, long long low, long long high, Line* kept) {
    qsort(lines, count, sizeof(Line), by_slope);
    int size = 0;
    long long last_p = 0, last_d = 0;
    for (int i = 0; i < count; i++) {
        Line line = lines[i];
        if (last_d != 0 && line.p * last_d == last_p * line.d) continue;
        last_p = line.p;
        last_d = line.d;
        line.since = low;
        while (size > 0) {
            Line top = kept[size - 1];
            long long k = top.p * line.d - line.p * top.d;
            long long first = up_div(line.q * top.d - top.q * line.d, k);
            if (first <= top.since) {
                size--;
                continue;
            }
            line.since = first;
            break;
        }
        if (line.since <= high) kept[size++] = line;
    }
    return size;
}

/* side is W; (a[i], b[i], c[i]) are the rules. Returns the number of legal points. */
long long count_pegs(long long side, int n, const int* a, const int* b, const int* c) {
    long long low = -side, high = side;
    Line* ceilings = (Line*)malloc((n + 1) * sizeof(Line));
    Line* floors = (Line*)malloc((n + 1) * sizeof(Line));
    Line* up = (Line*)malloc((n + 1) * sizeof(Line));
    Line* down = (Line*)malloc((n + 1) * sizeof(Line));
    int nc = 1, nf = 1;
    ceilings[0] = (Line){0, side, 1, 0};
    floors[0] = (Line){0, side, 1, 0};
    for (int t = 0; t < n; t++) {
        if (b[t] > 0) ceilings[nc++] = (Line){-a[t], c[t], b[t], 0};
        else if (b[t] < 0) floors[nf++] = (Line){-a[t], c[t], -b[t], 0};
        else if (a[t] > 0) {
            long long limit = down_div(c[t], a[t]);
            if (limit < high) high = limit;
        } else {
            long long limit = up_div(c[t], a[t]);
            if (limit > low) low = limit;
        }
    }
    long long total = 0, x = low;
    if (low <= high) {
        int nu = envelope(ceilings, nc, low, high, up);
        int nd = envelope(floors, nf, low, high, down);
        int i = 0, j = 0;
        while (x <= high) {
            long long end = high;
            if (i + 1 < nu && up[i + 1].since - 1 < end) end = up[i + 1].since - 1;
            if (j + 1 < nd && down[j + 1].since - 1 < end) end = down[j + 1].since - 1;
            Line u = up[i], v = down[j];
            long long k = u.p * v.d + v.p * u.d, m = -(u.q * v.d + v.q * u.d);
            long long left = x, right = end;
            if (k > 0) {
                if (up_div(m, k) > left) left = up_div(m, k);
            } else if (k < 0) {
                if (down_div(m, k) < right) right = down_div(m, k);
            } else if (m > 0) {
                right = left - 1;
            }
            if (left <= right) {
                long long width = right - left + 1;
                total += width + floor_sum(width, u.d, u.p, u.p * left + u.q) + floor_sum(width, v.d, v.p, v.p * left + v.q);
            }
            x = end + 1;
            if (i + 1 < nu && up[i + 1].since == x) i++;
            if (j + 1 < nd && down[j + 1].since == x) j++;
        }
    }
    free(ceilings);
    free(floors);
    free(up);
    free(down);
    return total;
}

int main(void) {
    int n;
    long long side;
    if (scanf("%d %lld", &n, &side) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    int* b = (int*)malloc(n * sizeof(int));
    int* c = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d %d", &a[i], &b[i], &c[i]);
    printf("%lld\n", count_pegs(side, n, a, b, c));
    free(a);
    free(b);
    free(c);
    return 0;
}
