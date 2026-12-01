#include <stdio.h>
#include <stdlib.h>

static long long *g_arrive, *g_need, *g_urg;

/* Job a comes before job b: more urgent, then earlier, then smaller number. */
static int before(int a, int b) {
    if (g_urg[a] != g_urg[b]) return g_urg[a] > g_urg[b];
    if (g_arrive[a] != g_arrive[b]) return g_arrive[a] < g_arrive[b];
    return a < b;
}

/* A heap of job numbers ordered by before(), written by hand. */
static int *heap;
static int hsize;

static void hpush(int j) {
    int i = hsize++;
    heap[i] = j;
    while (i > 0) {
        int p = (i - 1) / 2;
        if (!before(heap[i], heap[p])) break;
        int tmp = heap[i]; heap[i] = heap[p]; heap[p] = tmp;
        i = p;
    }
}

static int hpop(void) {
    int top = heap[0];
    heap[0] = heap[--hsize];
    int i = 0;
    for (;;) {
        int l = 2 * i + 1, r = l + 1, b = i;
        if (l < hsize && before(heap[l], heap[b])) b = l;
        if (r < hsize && before(heap[r], heap[b])) b = r;
        if (b == i) break;
        int tmp = heap[i]; heap[i] = heap[b]; heap[b] = tmp;
        i = b;
    }
    return top;
}

static int by_arrival(const void *x, const void *y) {
    int a = *(const int *)x, b = *(const int *)y;
    if (g_arrive[a] != g_arrive[b]) return g_arrive[a] < g_arrive[b] ? -1 : 1;
    return a - b;
}

/* Event loop with pauses; writes the finish order (job numbers from 1), the total wait and the pauses. */
void run_desk(int n, int *done, long long *total_wait, int *pauses) {
    int *order = malloc(sizeof(int) * n);
    long long *rem = malloc(sizeof(long long) * n);
    for (int j = 0; j < n; j++) {
        order[j] = j;
        rem[j] = g_need[j];
    }
    qsort(order, n, sizeof(int), by_arrival);
    hsize = 0;
    int cnt = 0, nxt = 0, running = -1;
    long long now = 0;
    *total_wait = 0;
    *pauses = 0;
    while (cnt < n) {
        if (running == -1) {
            if (hsize == 0 && nxt < n && g_arrive[order[nxt]] > now) now = g_arrive[order[nxt]];
            while (nxt < n && g_arrive[order[nxt]] <= now) hpush(order[nxt++]);
            running = hpop();
        }
        long long end = now + rem[running];
        if (nxt == n || end <= g_arrive[order[nxt]]) {
            now = end;
            rem[running] = 0;
            done[cnt++] = running + 1;
            *total_wait += now - g_arrive[running] - g_need[running];
            running = -1;
        } else {
            long long t = g_arrive[order[nxt]];
            rem[running] -= t - now;
            now = t;
            while (nxt < n && g_arrive[order[nxt]] == now) hpush(order[nxt++]);
            if (before(heap[0], running)) {
                hpush(running);
                (*pauses)++;
                running = -1;
            }
        }
    }
    free(order);
    free(rem);
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    g_arrive = malloc(sizeof(long long) * 100005);
    g_need = malloc(sizeof(long long) * 100005);
    g_urg = malloc(sizeof(long long) * 100005);
    heap = malloc(sizeof(int) * 100005);
    int *done = malloc(sizeof(int) * 100005);
    while (t--) {
        int n;
        scanf("%d", &n);
        for (int j = 0; j < n; j++) scanf("%lld %lld %lld", &g_arrive[j], &g_need[j], &g_urg[j]);
        long long wait;
        int pauses;
        run_desk(n, done, &wait, &pauses);
        for (int q = 0; q < n; q++) printf(q ? " %d" : "%d", done[q]);
        printf("\n%lld %d\n", wait, pauses);
    }
    return 0;
}
