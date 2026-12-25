#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int vec[10001][30], stamp_of[10001][30];

static void add_vector(int g, int z, int t) {
    for (int bit = 29; bit >= 0; bit--) {
        if (!(z >> bit & 1)) continue;
        if (vec[g][bit] == 0) {
            vec[g][bit] = z;
            stamp_of[g][bit] = t;
            return;
        }
        z ^= vec[g][bit];
    }
}

/* roads holds u, v, w for each road; clues holds a, b, c for each clue. Fills out[0..q-1]. */
void earliest_road(int n, int m, const int* roads, int q, const int* clues, int* out) {
    static int parent[10001], joined[10001], step[10001], size[10001];
    int never = m + 1;
    for (int v = 0; v <= n; v++) {
        parent[v] = v;
        joined[v] = never;
        size[v] = 1;
    }
    for (int t = 1; t <= m; t++) {
        const int* road = roads + 3 * (t - 1);
        int x = road[0], y = road[1], z = road[2];
        while (parent[x] != x) {
            z ^= step[x];
            x = parent[x];
        }
        while (parent[y] != y) {
            z ^= step[y];
            y = parent[y];
        }
        if (x == y) {
            add_vector(x, z, t);
            continue;
        }
        if (size[x] > size[y]) {
            int swap = x;
            x = y;
            y = swap;
        }
        parent[x] = y;
        joined[x] = t;
        step[x] = z;
        size[y] += size[x];
        for (int bit = 0; bit < 30; bit++)
            if (vec[x][bit]) add_vector(y, vec[x][bit], t);
    }
    for (int i = 0; i < q; i++) {
        int x = clues[3 * i], y = clues[3 * i + 1], z = clues[3 * i + 2], since = 0;
        while (x != y) {
            if (joined[x] > joined[y]) {
                int swap = x;
                x = y;
                y = swap;
            }
            if (joined[x] == never) break;
            since = joined[x];
            z ^= step[x];
            x = parent[x];
        }
        int answer = -1;
        if (x == y) {
            while (1) {
                int rest = z, when = since;
                for (int bit = 29; bit >= 0; bit--) {
                    if (!(rest >> bit & 1)) continue;
                    if (vec[x][bit] == 0) break;
                    rest ^= vec[x][bit];
                    if (stamp_of[x][bit] > when) when = stamp_of[x][bit];
                }
                if (rest == 0 && when < joined[x]) {
                    answer = when;
                    break;
                }
                if (joined[x] == never) break;
                since = joined[x];
                x = parent[x];
            }
        }
        out[i] = answer;
    }
}

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    int* roads = (int*)malloc(sizeof(int) * (3 * m + 1));
    int* clues = (int*)malloc(sizeof(int) * 3 * q);
    int* out = (int*)malloc(sizeof(int) * q);
    for (int i = 0; i < 3 * m; i++) scanf("%d", &roads[i]);
    for (int i = 0; i < 3 * q; i++) scanf("%d", &clues[i]);
    earliest_road(n, m, roads, q, clues, out);
    for (int i = 0; i < q; i++) printf("%d\n", out[i]);
    return 0;
}
