#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define FAR (1LL << 60)
#define SHIFT 17

/* a heap of (time << SHIFT | camp) */
static long long heap[200005];
static int held;

static void heap_push(long long x) {
    int i = ++held;
    while (i > 1 && heap[i / 2] > x) {
        heap[i] = heap[i / 2];
        i /= 2;
    }
    heap[i] = x;
}

static long long heap_pop(void) {
    long long best = heap[1], x = heap[held--];
    int i = 1;
    while (2 * i <= held) {
        int c = 2 * i;
        if (c < held && heap[c + 1] < heap[c]) c++;
        if (heap[c] >= x) break;
        heap[i] = heap[c];
        i = c;
    }
    heap[i] = x;
    return best;
}

typedef struct {
    long long ring;
    int u, v;
} Other;

static int by_ring(const void* s, const void* t) {
    long long a = ((const Other*)s)->ring, b = ((const Other*)t)->ring;
    return a < b ? -1 : a > b;
}

static int climb(int* top, int x) {
    while (top[x] != x) x = top[x] = top[top[x]];
    return x;
}

/* Trail i joins u[i] and v[i] and takes w[i]. Returns the safe time from camp 1 to camp n, or -1. */
long long safe_time(int n, int m, const int* u, const int* v, const int* w) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* after = (int*)malloc(2 * m * sizeof(int));
    long long* dist = (long long*)malloc((n + 1) * sizeof(long long));
    long long* detour = (long long*)malloc((n + 1) * sizeof(long long));
    long long* safe = (long long*)malloc((n + 1) * sizeof(long long));
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* tree = (int*)malloc((n + 1) * sizeof(int));
    int* top = (int*)malloc((n + 1) * sizeof(int));
    char* done = (char*)calloc(n + 1, 1);
    Other* others = (Other*)malloc(m * sizeof(Other));
    for (int x = 0; x <= n; x++) {
        head[x] = tree[x] = -1;
        top[x] = x; /* leads to the nearest camp above that has no detour yet */
        dist[x] = detour[x] = safe[x] = FAR;
    }
    for (int i = 0; i < m; i++) {
        after[2 * i] = head[u[i]];
        head[u[i]] = 2 * i;
        after[2 * i + 1] = head[v[i]];
        head[v[i]] = 2 * i + 1;
    }
    held = 0;
    dist[n] = 0;
    heap_push(n);
    while (held) {
        long long now = heap_pop(), d = now >> SHIFT;
        int x = (int)(now & ((1 << SHIFT) - 1));
        if (d > dist[x]) continue;
        for (int e = head[x]; e >= 0; e = after[e]) {
            int i = e / 2, y = u[i] ^ v[i] ^ x;
            if (d + w[i] < dist[y]) {
                dist[y] = d + w[i];
                parent[y] = x;
                tree[y] = i;
                heap_push(dist[y] << SHIFT | y);
            }
        }
    }
    int size = 0;
    for (int i = 0; i < m; i++) {
        if (dist[u[i]] < FAR && tree[u[i]] != i && tree[v[i]] != i) {
            others[size].ring = dist[u[i]] + dist[v[i]] + w[i];
            others[size].u = u[i];
            others[size++].v = v[i];
        }
    }
    qsort(others, size, sizeof(Other), by_ring);
    detour[n] = 0;
    for (int o = 0; o < size; o++) {
        int a = climb(top, others[o].u), b = climb(top, others[o].v);
        while (a != b) {
            if (dist[a] < dist[b]) {
                int t = a;
                a = b;
                b = t;
            }
            detour[a] = others[o].ring - dist[a];
            top[a] = parent[a];
            a = climb(top, a);
        }
    }
    long long answer = -1;
    safe[n] = 0;
    heap_push(n);
    while (held) {
        long long now = heap_pop(), d = now >> SHIFT;
        int x = (int)(now & ((1 << SHIFT) - 1));
        if (done[x]) continue;
        done[x] = 1;
        if (x == 1) {
            answer = d;
            break;
        }
        for (int e = head[x]; e >= 0; e = after[e]) {
            int i = e / 2, y = u[i] ^ v[i] ^ x;
            long long worst = d + w[i] > detour[y] ? d + w[i] : detour[y];
            if (worst < safe[y]) {
                safe[y] = worst;
                heap_push(worst << SHIFT | y);
            }
        }
    }
    free(head);
    free(after);
    free(dist);
    free(detour);
    free(safe);
    free(parent);
    free(tree);
    free(top);
    free(done);
    free(others);
    return answer;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* u = (int*)malloc(m * sizeof(int));
    int* v = (int*)malloc(m * sizeof(int));
    int* w = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d %d", &u[i], &v[i], &w[i]);
    printf("%lld\n", safe_time(n, m, u, v, w));
    free(u);
    free(v);
    free(w);
    return 0;
}
