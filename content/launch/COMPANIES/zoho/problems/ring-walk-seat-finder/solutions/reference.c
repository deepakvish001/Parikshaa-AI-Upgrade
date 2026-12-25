#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Write the row and column of ticket k, counted from 1. */
void find_seat(long long R, long long C, long long k, long long* row, long long* col) {
    long long low = 0, high = ((R < C ? R : C) - 1) / 2;
    while (low < high) {
        long long mid = (low + high + 1) / 2;
        if (R * C - (R - 2 * mid) * (C - 2 * mid) < k) low = mid;
        else high = mid - 1;
    }
    long long d = low, h = R - 2 * d, w = C - 2 * d;
    long long t = k - (R * C - h * w) - 1;
    if (h == 1) {
        *row = d + 1;
        *col = d + t + 1;
        return;
    }
    if (w == 1) {
        *row = d + t + 1;
        *col = d + 1;
        return;
    }
    int turned = d % 2 == 1;
    if (turned) {
        long long s = h;
        h = w;
        w = s;
    }
    long long r, c;
    if (t < w) r = 0, c = t;
    else if (t < w + h - 1) r = t - w + 1, c = w - 1;
    else if (t < 2 * w + h - 2) r = h - 1, c = 2 * w + h - 3 - t;
    else r = 2 * w + 2 * h - 4 - t, c = 0;
    *row = d + (turned ? c : r) + 1;
    *col = d + (turned ? r : c) + 1;
}

int main(void) {
    long long R, C, k, row, col;
    int q;
    if (scanf("%lld %lld %d", &R, &C, &q) != 3) return 0;
    while (q--) {
        if (scanf("%lld", &k) != 1) return 0;
        find_seat(R, C, k, &row, &col);
        printf("%lld %lld\n", row, col);
    }
    return 0;
}
