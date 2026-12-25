#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int end_at[70000][10], trip_of[70000][10];
static int cap;

static void leaf(int v, int load) {
    for (int s = 0; s < cap; s++) {
        int full = s + load >= cap;
        end_at[v][s] = full ? 0 : s + load;
        trip_of[v][s] = full;
    }
}

static void pull(int v) {
    int a = 2 * v, b = a + 1;
    for (int s = 0; s < cap; s++) {
        int m = end_at[a][s];
        end_at[v][s] = end_at[b][m];
        trip_of[v][s] = trip_of[a][s] + trip_of[b][m];
    }
}
/* events: q rows of {1, i, x, 0} or {2, l, r, h}. Writes each question's trips and final heat and returns their number. */
int breaker_runs(int n, int c, const int* w, int q, const int* events, int* out_trips, int* out_heat) {
    cap = c;
    int size = 1, count = 0;
    while (size < n) size *= 2;
    for (int v = 0; v < 2 * size; v++)
        for (int s = 0; s < 10; s++) {
            end_at[v][s] = s;
            trip_of[v][s] = 0;
        }
    for (int i = 0; i < n; i++) leaf(size + i, w[i]);
    for (int v = size - 1; v > 0; v--) pull(v);
    for (int t = 0; t < q; t++) {
        const int* e = events + 4 * t;
        if (e[0] == 1) {
            int v = size + e[1] - 1;
            leaf(v, e[2]);
            for (v /= 2; v > 0; v /= 2) pull(v);
            continue;
        }
        int left[64], right[64], a = 0, b = 0;
        for (int lo = size + e[1] - 1, hi = size + e[2]; lo < hi; lo /= 2, hi /= 2) {
            if (lo & 1) left[a++] = lo++;
            if (hi & 1) right[b++] = --hi;
        }
        while (b > 0) left[a++] = right[--b];
        int heat = e[3], total = 0;
        for (int k = 0; k < a; k++) {
            int v = left[k];
            total += trip_of[v][heat];
            heat = end_at[v][heat];
        }
        out_trips[count] = total;
        out_heat[count] = heat;
        count++;
    }
    return count;
}

int main(void) {
    int n, q, c;
    if (scanf("%d %d %d", &n, &q, &c) != 3) return 0;
    int* w = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &w[i]);
    int* events = (int*)calloc(4 * q, sizeof(int));
    for (int t = 0; t < q; t++) {
        int* e = events + 4 * t;
        scanf("%d %d %d", &e[0], &e[1], &e[2]);
        if (e[0] == 2) scanf("%d", &e[3]);
    }
    int* out_trips = (int*)malloc(q * sizeof(int));
    int* out_heat = (int*)malloc(q * sizeof(int));
    int count = breaker_runs(n, c, w, q, events, out_trips, out_heat);
    for (int i = 0; i < count; i++) printf("%d %d\n", out_trips[i], out_heat[i]);
    return 0;
}
