#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static void transform(double* re, double* im, const double* wr, const double* wi, int size) {
    for (int i = 1, j = 0; i < size; i++) {
        int bit = size >> 1;
        for (; j & bit; bit >>= 1) j ^= bit;
        j |= bit;
        if (i < j) {
            double t = re[i];
            re[i] = re[j];
            re[j] = t;
            t = im[i];
            im[i] = im[j];
            im[j] = t;
        }
    }
    for (int half = 1; half < size; half *= 2)
        for (int s = 0; s < size; s += 2 * half)
            for (int k = 0; k < half; k++) {
                int lo = s + k, hi = lo + half;
                double tr = re[hi] * wr[half + k] - im[hi] * wi[half + k];
                double ti = re[hi] * wi[half + k] + im[hi] * wr[half + k];
                re[hi] = re[lo] - tr;
                im[hi] = im[lo] - ti;
                re[lo] += tr;
                im[lo] += ti;
            }
}

/* a[j] is the height of tooth j, b[i] the limit of hole i. Writes least work, smallest turn, number of turns. */
void best_turn(int n, const int* a, const int* b, long long* answer) {
    int size = 1;
    while (size < 2 * n) size *= 2;
    double *wr = calloc(size, sizeof(double)), *wi = calloc(size, sizeof(double));
    double *sr = calloc(size, sizeof(double)), *si = calloc(size, sizeof(double));
    double *re = calloc(size, sizeof(double)), *im = calloc(size, sizeof(double));
    for (int half = 1; half < size; half *= 2)
        for (int k = 0; k < half; k++) {
            wr[half + k] = cos(acos(-1.0) * k / half);
            wi[half + k] = sin(acos(-1.0) * k / half);
        }
    for (int v = 1; v <= 8; v++) {
        for (int i = 0; i < size; i++) re[i] = im[i] = 0;
        for (int i = 0; i < n; i++) {
            re[i] = a[i] >= v;
            im[i] = b[n - 1 - i] < v;
        }
        transform(re, im, wr, wi, size);
        for (int k = 0; k < size; k++) {
            int other = (size - k) & (size - 1);
            double pr = re[k], pi = im[k], qr = re[other], qi = -im[other];
            double dr = (pr * pr - pi * pi) - (qr * qr - qi * qi);
            double di = 2 * pr * pi - 2 * qr * qi;
            sr[k] += di * 0.25;
            si[k] -= dr * 0.25;
        }
    }
    for (int k = 0; k < size; k++) si[k] = -si[k];
    transform(sr, si, wr, wi, size);
    long long best = -1, first = 0, times = 0;
    for (int r = 0; r < n; r++) {
        double value = sr[n - 1 + r] + (r > 0 ? sr[r - 1] : 0.0);
        long long work = (long long)(value / size + 0.5);
        if (best < 0 || work < best) {
            best = work;
            first = r;
            times = 1;
        } else if (work == best) {
            times++;
        }
    }
    answer[0] = best;
    answer[1] = first;
    answer[2] = times;
    free(wr); free(wi); free(sr); free(si); free(re); free(im);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int *a = calloc(n, sizeof(int)), *b = calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < n; i++) scanf("%d", &b[i]);
    long long answer[3];
    best_turn(n, a, b, answer);
    printf("%lld %lld %lld\n", answer[0], answer[1], answer[2]);
    free(a); free(b);
    return 0;
}
