#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* A half: worth of the two caves, kind of the nearer one, kind of the last one. */
typedef struct {
    int w, a, b;
} Half;

static const int* sort_worth;

static int by_worth(const void* p, const void* q) {
    return sort_worth[*(const int*)q] - sort_worth[*(const int*)p];
}

static int by_half(const void* p, const void* q) {
    return ((const Half*)q)->w - ((const Half*)p)->w;
}

/* Improve best with two halves that fit; two is the worth of the middle caves. */
static int join(const Half* left, int p, const Half* right, int q, int ku, int kv, int two, int best) {
    if (ku == kv || q == 0) return best;
    for (int i = 0; i < p; i++) {
        Half g = left[i];
        if (two + g.w + right[0].w <= best) break;
        if (g.a == kv || g.b == kv) continue;
        for (int j = 0; j < q; j++) {
            Half h = right[j];
            if (two + g.w + h.w <= best) break;
            if (h.a == ku || h.b == ku || h.a == g.a || h.a == g.b || h.b == g.a || h.b == g.b) continue;
            best = two + g.w + h.w;
            break;
        }
    }
    return best;
}

/* kind[i] and worth[i] for i = 1..n, tunnel j joins from[j] and to[j]. Returns the best total or -1. */
int best_tour(int n, const int* kind, const int* worth, int m, const int* from, const int* to) {
    int* start = (int*)calloc(n + 3, sizeof(int));
    int* near = (int*)malloc(2 * m * sizeof(int));
    for (int j = 0; j < m; j++) {
        start[from[j] + 2]++;
        start[to[j] + 2]++;
    }
    for (int i = 2; i <= n + 2; i++) start[i] += start[i - 1];
    for (int j = 0; j < m; j++) {
        near[start[from[j] + 1]++] = to[j];
        near[start[to[j] + 1]++] = from[j];
    }
    /* last[5a..]: the best five neighbours of a, of five different kinds */
    int* last = (int*)calloc(5 * (n + 1), sizeof(int));
    int* have = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) order[i] = i + 1;
    sort_worth = worth;
    qsort(order, n, sizeof(int), by_worth);
    for (int t = 0; t < n; t++) {
        int b = order[t];
        for (int e = start[b]; e < start[b + 1]; e++) {
            int a = near[e], fresh = 1;
            if (have[a] == 5 || kind[a] == kind[b]) continue;
            for (int x = 0; x < have[a]; x++)
                if (kind[last[5 * a + x]] == kind[b]) fresh = 0;
            if (fresh) last[5 * a + have[a]++] = b;
        }
    }
    Half* halves = (Half*)malloc(13 * (n + 1) * sizeof(Half));
    int* size = (int*)calloc(n + 1, sizeof(int));
    Half* options = (Half*)malloc(5 * (n + 1) * sizeof(Half));
    for (int u = 1; u <= n; u++) {
        int c = 0;
        for (int e = start[u]; e < start[u + 1]; e++) {
            int a = near[e];
            if (kind[a] == kind[u]) continue;
            for (int x = 0; x < have[a]; x++) {
                int b = last[5 * a + x];
                if (kind[b] != kind[u]) {
                    Half h = {worth[a] + worth[b], kind[a], kind[b]};
                    options[c++] = h;
                }
            }
        }
        qsort(options, c, sizeof(Half), by_half);
        Half* kept = halves + 13 * u;
        for (int t = 0; t < c && size[u] < 13; t++) {
            Half h = options[t];
            int with_a = 0, with_b = 0, same = 0;
            for (int x = 0; x < size[u]; x++) {
                int a = kept[x].a == h.a || kept[x].b == h.a, b = kept[x].a == h.b || kept[x].b == h.b;
                with_a += a;
                with_b += b;
                same |= a && b;
            }
            if (!same && with_a < 4 && with_b < 4) kept[size[u]++] = h;
        }
    }
    int best = -1;
    for (int j = 0; j < m; j++) {
        int u = from[j], v = to[j];
        best = join(halves + 13 * u, size[u], halves + 13 * v, size[v], kind[u], kind[v], worth[u] + worth[v], best);
    }
    free(start), free(near), free(last), free(have), free(order), free(halves), free(size), free(options);
    return best;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* kind = (int*)calloc(n + 1, sizeof(int));
    int* worth = (int*)calloc(n + 1, sizeof(int));
    int* from = (int*)malloc(m * sizeof(int));
    int* to = (int*)malloc(m * sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &kind[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &worth[i]);
    for (int j = 0; j < m; j++) scanf("%d %d", &from[j], &to[j]);
    printf("%d\n", best_tour(n, kind, worth, m, from, to));
    free(kind), free(worth), free(from), free(to);
    return 0;
}
