#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int size_, cap_;
static int (*trips_)[11];
static int (*load_)[11];

static void set_leaf(int p, int x) {
    for (int e = 0; e <= cap_; e++) {
        int fits = e + x <= cap_;
        trips_[p][e] = fits ? 0 : 1;
        load_[p][e] = fits ? e + x : x;
    }
}

static void pull(int p) {
    for (int e = 0; e <= cap_; e++) {
        int mid = load_[2 * p][e];
        trips_[p][e] = trips_[2 * p][e] + trips_[2 * p + 1][mid];
        load_[p][e] = load_[2 * p + 1][mid];
    }
}

/* queries[i] = {1, i, x} or {2, l, t}, 1-based. Writes the answers of kind 2 and returns their number. */
int trip_starts(int n, int cap, const int* w, int q, int (*queries)[3], int* out) {
    cap_ = cap;
    size_ = 1;
    while (size_ < n) size_ *= 2;
    trips_ = calloc(2 * size_, sizeof(*trips_));
    load_ = calloc(2 * size_, sizeof(*load_));
    for (int p = 0; p < 2 * size_; p++)
        for (int e = 0; e <= cap; e++) load_[p][e] = e;
    for (int i = 0; i < n; i++) set_leaf(size_ + i, w[i]);
    for (int p = size_ - 1; p > 0; p--) pull(p);
    int count = 0;
    for (int j = 0; j < q; j++) {
        int a = queries[j][1], b = queries[j][2];
        if (queries[j][0] == 1) {
            int p = size_ + a - 1;
            set_leaf(p, b);
            for (p /= 2; p > 0; p /= 2) pull(p);
            continue;
        }
        int need = b - 1;
        if (need == 0) {
            out[count++] = a;
            continue;
        }
        int p = size_ + a - 1, have = 0, answer = -1;
        while (1) {
            while (p % 2 == 0) p /= 2;
            int here = trips_[p][have];
            if (here >= need) {
                while (p < size_) {
                    p *= 2;
                    if (trips_[p][have] < need) {
                        need -= trips_[p][have];
                        have = load_[p][have];
                        p++;
                    }
                }
                answer = p - size_ + 1;
                break;
            }
            need -= here;
            have = load_[p][have];
            p++;
            if ((p & (p - 1)) == 0) break;
        }
        out[count++] = answer;
    }
    free(trips_);
    free(load_);
    return count;
}

int main(void) {
    int n, cap, q;
    if (scanf("%d %d %d", &n, &cap, &q) != 3) return 0;
    int* w = malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) scanf("%d", &w[i]);
    int (*queries)[3] = malloc(sizeof(*queries) * q);
    for (int i = 0; i < q; i++) scanf("%d %d %d", &queries[i][0], &queries[i][1], &queries[i][2]);
    int* out = malloc(sizeof(int) * q);
    int count = trip_starts(n, cap, w, q, queries, out);
    for (int i = 0; i < count; i++) printf("%d\n", out[i]);
    return 0;
}
