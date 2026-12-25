#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Indexes of the two cheapest entries with different keys, among entries whose other feature is not banned. */
static void two_best(const long long* total, const int* ids, int size, const int* key, const int* skip, int banned, int* out) {
    int first = -1, second = -1;
    for (int j = 0; j < size; j++) {
        if (skip[ids[j]] == banned) continue;
        if (first < 0 || total[j] < total[first]) {
            if (first >= 0 && key[ids[j]] != key[ids[first]]) second = first;
            first = j;
        } else if (key[ids[j]] != key[ids[first]] && (second < 0 || total[j] < total[second])) {
            second = j;
        }
    }
    out[0] = first;
    out[1] = second;
}

/* The offers of station i follow those of station i-1 in colour, maker and cost. Returns the smallest total or -1. */
long long cheapest_line(int n, const int* count, const int* colour, const int* maker, const int* cost) {
    static long long a[40000], b[40000];
    static int ia[40000], ib[40000];
    long long *total = a, *next = b;
    int *ids = ia, *next_ids = ib;
    int size = 0, at = 0;
    for (int station = 0; station < n; station++) {
        int top = -1;
        int other_colour[2] = {-1, -1}, other_maker[2] = {-1, -1};
        if (station > 0 && size > 0) {
            top = 0;
            for (int j = 1; j < size; j++)
                if (total[j] < total[top]) top = j;
            two_best(total, ids, size, maker, colour, colour[ids[top]], other_colour);
            two_best(total, ids, size, colour, maker, maker[ids[top]], other_maker);
        }
        int made = 0;
        for (int i = at; i < at + count[station]; i++) {
            int c = colour[i], m = maker[i];
            if (station == 0) {
                next[made] = cost[i];
                next_ids[made++] = i;
                continue;
            }
            if (size == 0) continue;
            long long found = -1;
            if (c != colour[ids[top]] && m != maker[ids[top]]) {
                found = total[top];
            } else if (c == colour[ids[top]]) {
                for (int t = 0; t < 2 && found < 0; t++) {
                    int j = other_colour[t];
                    if (j >= 0 && maker[ids[j]] != m) found = total[j];
                }
            } else {
                for (int t = 0; t < 2 && found < 0; t++) {
                    int j = other_maker[t];
                    if (j >= 0 && colour[ids[j]] != c) found = total[j];
                }
            }
            if (found >= 0) {
                next[made] = found + cost[i];
                next_ids[made++] = i;
            }
        }
        at += count[station];
        long long* t = total;
        total = next;
        next = t;
        int* u = ids;
        ids = next_ids;
        next_ids = u;
        size = made;
    }
    long long answer = -1;
    for (int j = 0; j < size; j++)
        if (answer < 0 || total[j] < answer) answer = total[j];
    return answer;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    static int count[40000], colour[40000], maker[40000], cost[40000];
    int used = 0;
    for (int s = 0; s < n; s++) {
        scanf("%d", &count[s]);
        for (int i = 0; i < count[s]; i++, used++) scanf("%d %d %d", &colour[used], &maker[used], &cost[used]);
    }
    printf("%lld\n", cheapest_line(n, count, colour, maker, cost));
    return 0;
}
