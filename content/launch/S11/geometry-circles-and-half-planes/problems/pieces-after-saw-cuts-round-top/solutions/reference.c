#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long gcd_of(long long a, long long b) {
    a = llabs(a);
    b = llabs(b);
    while (b) {
        long long t = a % b;
        a = b;
        b = t;
    }
    return a;
}

static int by_value(const void* p, const void* q) {
    double a = *(const double*)p, b = *(const double*)q;
    return (a > b) - (a < b);
}

/* cuts[i] holds x1, y1, x2, y2. Return the number of pieces. */
long long count_pieces(int R, int n, int cuts[][4]) {
    long long (*done)[3] = malloc(sizeof(*done) * n);
    double* seen = malloc(sizeof(double) * n);
    int m = 0;
    long long pieces = 1, limit = (long long)R * R;
    for (int i = 0; i < n; i++) {
        long long a = cuts[i][3] - cuts[i][1], b = cuts[i][0] - cuts[i][2];
        long long c = a * cuts[i][0] + b * cuts[i][1];
        long long g = gcd_of(gcd_of(a, b), c);
        if (a < 0 || (a == 0 && b < 0)) g = -g;
        a /= g;
        b /= g;
        c /= g;
        if (c * c >= limit * (a * a + b * b)) continue;
        int k = 0, same = 0;
        for (int j = 0; j < m; j++) {
            long long d = done[j][0], e = done[j][1], f = done[j][2];
            long long det = a * e - d * b;
            if (det == 0) {
                if (a == d && b == e && c == f) {
                    same = 1;
                    break;
                }
                continue;
            }
            long long px = c * e - f * b, py = a * f - d * c;
            if (px * px + py * py < limit * det * det)
                seen[k++] = (b ? (double)px / det : (double)py / det) + 0.0;
        }
        if (same) continue;
        qsort(seen, k, sizeof(double), by_value);
        for (int j = 0; j < k; j++)
            if (j == 0 || seen[j] != seen[j - 1]) pieces++;
        pieces++;
        done[m][0] = a;
        done[m][1] = b;
        done[m][2] = c;
        m++;
    }
    free(done);
    free(seen);
    return pieces;
}

int main(void) {
    int n, R;
    if (scanf("%d %d", &n, &R) != 2) return 0;
    int (*cuts)[4] = malloc(sizeof(*cuts) * n);
    for (int i = 0; i < n; i++) scanf("%d %d %d %d", &cuts[i][0], &cuts[i][1], &cuts[i][2], &cuts[i][3]);
    printf("%lld\n", count_pieces(R, n, cuts));
    free(cuts);
    return 0;
}
