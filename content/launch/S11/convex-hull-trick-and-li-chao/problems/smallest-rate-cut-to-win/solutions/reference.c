#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long rate, fee; } Item;

static int by_line(const void* x, const void* y) {
    const Item* u = x;
    const Item* v = y;
    if (u->rate != v->rate) return (u->rate < v->rate) - (u->rate > v->rate);
    return (u->fee > v->fee) - (u->fee < v->fee);
}

static long long floor_div(long long a, long long b) {
    return a / b - (a % b < 0 ? 1 : 0);
}

/* Writes the smallest cut of tractor i (or -1) into out[i]. */
void rate_cuts(int n, long long H, const long long* fee, const long long* rate, long long* out) {
    Item* order = malloc(n * sizeof *order);
    long long* fees = malloc(n * sizeof *fees);
    long long* rates = malloc(n * sizeof *rates);
    long long* starts = malloc(n * sizeof *starts);
    for (int i = 0; i < n; i++) {
        order[i].fee = fee[i];
        order[i].rate = rate[i];
    }
    qsort(order, n, sizeof *order, by_line);
    int size = 0;
    for (int o = 0; o < n; o++) {
        long long f = order[o].fee, r = order[o].rate;
        if (size > 0 && rates[size - 1] == r) continue;
        long long cross = 1;
        while (size > 0) {
            long long gap = f - fees[size - 1], fall = rates[size - 1] - r;
            cross = gap > 0 ? (gap + fall - 1) / fall : 1;
            if (cross > starts[size - 1]) break;
            size--;
            cross = 1;
        }
        if (cross <= H) {
            fees[size] = f;
            rates[size] = r;
            starts[size] = cross;
            size++;
        }
    }
    for (int i = 0; i < n; i++) {
        long long mine = fee[i];
        int at = 0, end = size;
        while (at < end) {
            int mid = (at + end) / 2;
            if (fees[mid] < mine) at = mid + 1;
            else end = mid;
        }
        int k = at < size ? at : size - 1;
        long long h = at < size ? starts[at] : H;
        long long best = floor_div(fees[k] + rates[k] * h - mine, h);
        if (at > 0) {
            h = at < size ? starts[at] - 1 : H;
            long long other = floor_div(fees[at - 1] + rates[at - 1] * h - mine, h);
            if (other > best) best = other;
        }
        long long cut = rate[i] - best > 0 ? rate[i] - best : 0;
        out[i] = cut <= rate[i] ? cut : -1;
    }
    free(order); free(fees); free(rates); free(starts);
}

int main(void) {
    int n;
    long long H;
    if (scanf("%d %lld", &n, &H) != 2) return 0;
    long long* fee = malloc(n * sizeof *fee);
    long long* rate = malloc(n * sizeof *rate);
    long long* out = malloc(n * sizeof *out);
    for (int i = 0; i < n; i++) scanf("%lld %lld", &fee[i], &rate[i]);
    rate_cuts(n, H, fee, rate, out);
    for (int i = 0; i < n; i++) printf("%lld ", out[i]);
    printf("\n");
    return 0;
}
