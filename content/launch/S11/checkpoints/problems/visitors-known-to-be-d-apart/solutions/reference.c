#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define SLOTS (1 << 22)
static int slot_group[SLOTS];
static long long slot_time[SLOTS];
static int slot_count[SLOTS];

/* the slot of (group, time): one table for all groups */
static int slot_of(int g, long long t) {
    unsigned long long h = ((unsigned long long)t ^ ((unsigned long long)g << 47)) * 0x9E3779B97F4A7C15ULL;
    h ^= h >> 29;
    h *= 0xBF58476D1CE4E5B9ULL;
    int s = (int)(h >> 42);
    while (slot_group[s] != 0 && (slot_group[s] != g || slot_time[s] != t)) s = (s + 1) & (SLOTS - 1);
    return s;
}

static int how_many(int g, long long t) {
    return slot_count[slot_of(g, t)];
}

static void put_one(int g, long long t) {
    int s = slot_of(g, t);
    slot_group[s] = g;
    slot_time[s] = t;
    slot_count[s]++;
}

/* Note k says time[u[k]] - time[v[k]] = w[k]. Writes the number of D-pairs after each note. */
void known_pairs(int n, int m, long long d, const int* u, const int* v, const long long* w, long long* answer) {
    int *group = calloc(n + 1, sizeof(int)), *size = calloc(n + 1, sizeof(int));
    int *next = calloc(n + 1, sizeof(int)), *tail = calloc(n + 1, sizeof(int));
    long long* time = calloc(n + 1, sizeof(long long));
    for (int x = 1; x <= n; x++) {
        group[x] = x;
        size[x] = 1;
        tail[x] = x;
        put_one(x, 0);
    }
    long long total = 0;
    for (int k = 0; k < m; k++) {
        int big = group[u[k]], small = group[v[k]];
        if (big != small) {
            long long shift = time[u[k]] - w[k] - time[v[k]];
            if (size[big] < size[small]) {
                int swap = big;
                big = small;
                small = swap;
                shift = -shift;
            }
            for (int x = small; x != 0; x = next[x]) {
                long long t = time[x] + shift;
                total += how_many(big, t + d);
                if (d != 0) total += how_many(big, t - d);
            }
            for (int x = small; x != 0; x = next[x]) {
                time[x] += shift;
                group[x] = big;
                put_one(big, time[x]);
            }
            next[tail[big]] = small;
            tail[big] = tail[small];
            size[big] += size[small];
        }
        answer[k] = total;
    }
    free(group); free(size); free(next); free(tail); free(time);
}

int main(void) {
    int n, m;
    long long d;
    if (scanf("%d %d %lld", &n, &m, &d) != 3) return 0;
    int *u = calloc(m, sizeof(int)), *v = calloc(m, sizeof(int));
    long long *w = calloc(m, sizeof(long long)), *answer = calloc(m, sizeof(long long));
    for (int k = 0; k < m; k++) scanf("%d %d %lld", &u[k], &v[k], &w[k]);
    known_pairs(n, m, d, u, v, w, answer);
    for (int k = 0; k < m; k++) printf("%lld\n", answer[k]);
    free(u); free(v); free(w); free(answer);
    return 0;
}
