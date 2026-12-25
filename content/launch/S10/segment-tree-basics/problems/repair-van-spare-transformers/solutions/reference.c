#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int top[70000];
static int size, places;

static void put(int i, int value) {
    int v = size + i;
    top[v] = value;
    for (v /= 2; v > 0; v /= 2) top[v] = top[2 * v] > top[2 * v + 1] ? top[2 * v] : top[2 * v + 1];
}

static int first_above(int start, int x) {
    int v = size + start;
    while (top[v] <= x) {
        while (v % 2 == 1) v /= 2;
        if (v == 0) return places;
        v++;
    }
    while (v < size) {
        v *= 2;
        if (top[v] <= x) v++;
    }
    return v - size;
}
/* events: q rows of 5 numbers, {1, i, y, 0, 0} or {2, l, r, x, k}. Writes each trip's count and total and returns the trips. */
int van_visits(int n, const int* load, int q, const int* events, int* counts, long long* totals) {
    places = n;
    size = 1;
    while (size < n) size *= 2;
    for (int v = 0; v < 2 * size; v++) top[v] = -1;
    for (int i = 0; i < n; i++) top[size + i] = load[i];
    for (int v = size - 1; v > 0; v--) top[v] = top[2 * v] > top[2 * v + 1] ? top[2 * v] : top[2 * v + 1];
    int trips = 0;
    for (int t = 0; t < q; t++) {
        const int* e = events + 5 * t;
        if (e[0] == 1) {
            put(e[1] - 1, e[2]);
            continue;
        }
        int r = e[2], x = e[3], k = e[4], count = 0;
        long long total = 0;
        for (int at = e[1] - 1; count < k && at < r; at++) {
            at = first_above(at, x);
            if (at >= r) break;
            count++;
            total += top[size + at];
            put(at, 0);
        }
        counts[trips] = count;
        totals[trips] = total;
        trips++;
    }
    return trips;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* load = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &load[i]);
    int* events = (int*)calloc(5 * q, sizeof(int));
    for (int t = 0; t < q; t++) {
        scanf("%d", &events[5 * t]);
        int more = events[5 * t] == 1 ? 2 : 4;
        for (int j = 1; j <= more; j++) scanf("%d", &events[5 * t + j]);
    }
    int* counts = (int*)malloc(q * sizeof(int));
    long long* totals = (long long*)malloc(q * sizeof(long long));
    int trips = van_visits(n, load, q, events, counts, totals);
    for (int i = 0; i < trips; i++) printf("%d %lld\n", counts[i], totals[i]);
    return 0;
}
