#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long* a;
    int n, cap;
} Heap;

static void heap_push(Heap* h, long long x) {
    if (h->n == h->cap) {
        h->cap = h->cap ? 2 * h->cap : 16;
        h->a = (long long*)realloc(h->a, h->cap * sizeof(long long));
    }
    int i = h->n++;
    while (i > 0 && h->a[(i - 1) / 2] > x) {
        h->a[i] = h->a[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    h->a[i] = x;
}

static void heap_pop(Heap* h) {
    long long x = h->a[--h->n];
    int i = 0;
    for (;;) {
        int c = 2 * i + 1;
        if (c >= h->n) break;
        if (c + 1 < h->n && h->a[c + 1] < h->a[c]) c++;
        if (h->a[c] >= x) break;
        h->a[i] = h->a[c];
        i = c;
    }
    h->a[i] = x;
}

/* events[i] is {1, s, c1, ..., cm} or {2, j}. Fill answer[i] with the smallest price after event i. */
void oven_costs(int m, const int* places, int q, long long (*events)[6], long long* answer) {
    const long long BASE = 1LL << 30;
    int spots = m + 1, known = 0;
    long long room[5];
    static Heap heaps[5][5];
    int* at = (int*)malloc(q * sizeof(int));
    int* line_of = (int*)malloc(q * sizeof(int));
    room[0] = 1LL << 40;
    for (int i = 0; i < m; i++) room[i + 1] = places[i];
    long long total = 0;
    for (int e = 0; e < q; e++) {
        long long w[5][5], dist[5] = {0, 0, 0, 0, 0};
        int mover[5][5], from[5] = {-1, -1, -1, -1, -1};
        for (int x = 0; x < spots; x++)
            for (int y = 0; y < spots; y++) {
                Heap* h = &heaps[x][y];
                while (h->n && at[h->a[0] & 32767] != x) heap_pop(h);
                mover[x][y] = -1;
                w[x][y] = 0;
                if (!h->n) continue;
                w[x][y] = (h->a[0] >> 15) - BASE;
                mover[x][y] = (int)(h->a[0] & 32767);
            }
        int who = -1;
        if (events[e][0] == 1) {
            who = known++;
            line_of[who] = e;
            at[who] = -1;
            for (int x = 0; x < spots; x++) dist[x] = events[e][x + 1];
        } else {
            room[events[e][1]]++;
        }
        int changed = 1;
        while (changed) {
            changed = 0;
            for (int x = 0; x < spots; x++)
                for (int y = 0; y < spots; y++)
                    if (mover[x][y] >= 0 && dist[x] + w[x][y] < dist[y]) {
                        dist[y] = dist[x] + w[x][y];
                        from[y] = x;
                        changed = 1;
                    }
        }
        int target = 0;
        if (who >= 0) {
            for (int x = 1; x < spots; x++)
                if (room[x] > 0 && dist[x] < dist[target]) target = x;
        } else {
            target = (int)events[e][1];
        }
        total += dist[target];
        int crystal[6], spot[6], n = 0, y = target;
        while (from[y] >= 0) {
            crystal[n] = mover[from[y]][y];
            spot[n++] = y;
            y = from[y];
        }
        room[target]--;
        if (who >= 0) {
            crystal[n] = who;
            spot[n++] = y;
        } else {
            room[y]++;
        }
        for (int i = 0; i < n; i++) {
            int c = crystal[i], to = spot[i];
            const long long* price = events[line_of[c]] + 1;
            at[c] = to;
            for (int z = 0; z < spots; z++)
                if (z != to) heap_push(&heaps[to][z], ((price[z] - price[to] + BASE) << 15) + c);
        }
        answer[e] = total;
    }
}

int main(void) {
    int m, q, places[4];
    if (scanf("%d %d", &m, &q) != 2) return 0;
    for (int i = 0; i < m; i++) scanf("%d", &places[i]);
    long long(*events)[6] = malloc(q * sizeof(*events));
    long long* answer = (long long*)malloc(q * sizeof(long long));
    for (int i = 0; i < q; i++) {
        scanf("%lld", &events[i][0]);
        int n = events[i][0] == 1 ? m + 2 : 2;
        for (int j = 1; j < n; j++) scanf("%lld", &events[i][j]);
    }
    oven_costs(m, places, q, events, answer);
    for (int i = 0; i < q; i++) printf("%lld\n", answer[i]);
    return 0;
}
