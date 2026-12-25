#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long when;
    int node;
} Item;
static Item pile[400005];
static int held = 0;
static long long* dist;

static void reach(int node, long long when) {
    if (dist[node] >= 0 && when >= dist[node]) return;
    dist[node] = when;
    int i = held++;
    while (i > 0 && pile[(i - 1) / 2].when > when) {
        pile[i] = pile[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    pile[i].when = when;
    pile[i].node = node;
}

static Item take(void) {
    Item top = pile[0], last = pile[--held];
    int i = 0;
    while (2 * i + 1 < held) {
        int c = 2 * i + 1;
        if (c + 1 < held && pile[c + 1].when < pile[c].when) c++;
        if (pile[c].when >= last.when) break;
        pile[i] = pile[c];
        i = c;
    }
    pile[i] = last;
    return top;
}

/* route j has period[j] and size[j] stops; stop[] and ride[] hold the routes one after another (ride is 0 at a route's last stop). */
long long earliest_arrival(int n, int r, const int* period, const int* size, const int* stop, const int* ride) {
    int total = 0;
    for (int j = 0; j < r; j++) total += size[j];
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* nxt = (int*)malloc(total * sizeof(int));
    long long* offset = (long long*)malloc(total * sizeof(long long));
    long long* beat = (long long*)malloc(total * sizeof(long long));
    for (int v = 0; v <= n; v++) head[v] = -1;
    int s = 0;
    for (int j = 0; j < r; j++) {
        long long before = 0;
        for (int i = 0; i < size[j]; i++, s++) {
            if (ride[s] > 0) {
                nxt[s] = head[stop[s]];
                head[stop[s]] = s;
            }
            offset[s] = before;
            beat[s] = period[j];
            before += ride[s];
        }
    }
    dist = (long long*)malloc((n + 1 + total) * sizeof(long long));
    for (int v = 0; v < n + 1 + total; v++) dist[v] = -1;
    long long answer = -1;
    reach(1, 0);
    while (held > 0) {
        Item top = take();
        long long now = top.when;
        int node = top.node;
        if (now != dist[node]) continue;
        if (node == n) {
            answer = now;
            break;
        }
        if (node <= n) {
            for (int e = head[node]; e >= 0; e = nxt[e]) {
                long long p = beat[e], o = offset[e];
                long long wait = now > o ? now - o : 0;
                reach(n + 2 + e, o + (wait + p - 1) / p * p + ride[e]);
            }
        } else {
            int e = node - n - 1;
            reach(stop[e], now);
            if (ride[e] > 0) reach(node + 1, now + ride[e]);
        }
    }
    free(head);
    free(nxt);
    free(offset);
    free(beat);
    free(dist);
    return answer;
}

int main(void) {
    int n, r;
    if (scanf("%d %d", &n, &r) != 2) return 0;
    int* period = (int*)malloc(r * sizeof(int));
    int* size = (int*)malloc(r * sizeof(int));
    int* stop = (int*)malloc(60005 * sizeof(int));
    int* ride = (int*)calloc(60005, sizeof(int));
    int s = 0;
    for (int j = 0; j < r; j++) {
        scanf("%d %d", &period[j], &size[j]);
        for (int i = 0; i < size[j]; i++) scanf("%d", &stop[s + i]);
        for (int i = 0; i + 1 < size[j]; i++) scanf("%d", &ride[s + i]);
        ride[s + size[j] - 1] = 0;
        s += size[j];
    }
    printf("%lld\n", earliest_arrival(n, r, period, size, stop, ride));
    free(period);
    free(size);
    free(stop);
    free(ride);
    return 0;
}
