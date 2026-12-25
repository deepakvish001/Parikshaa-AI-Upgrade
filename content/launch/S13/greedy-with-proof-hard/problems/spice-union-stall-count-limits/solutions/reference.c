#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define NO_PLAN (-1000000000000000000LL)

/* A leftist heap over the offices, smallest key on top. */
typedef struct {
    int *key, *left, *right, *dist;
} Heap;

static Heap new_heap(int n, const int* gain, int sign) {
    Heap h;
    h.key = (int*)calloc(n + 1, sizeof(int));
    h.left = (int*)calloc(n + 1, sizeof(int));
    h.right = (int*)calloc(n + 1, sizeof(int));
    h.dist = (int*)calloc(n + 1, sizeof(int));
    for (int v = 1; v <= n; v++) {
        h.key[v] = sign * gain[v];
        h.dist[v] = 1;
    }
    return h;
}

static int join(Heap* h, int x, int y) {
    if (!x || !y) return x + y;
    if (h->key[y] < h->key[x]) {
        int swap = x;
        x = y;
        y = swap;
    }
    int b = join(h, h->right[x], y), a = h->left[x];
    int turn = h->dist[a] < h->dist[b];
    h->left[x] = turn ? b : a;
    h->right[x] = turn ? a : b;
    h->dist[x] = h->dist[h->right[x]] + 1;
    return x;
}

static void free_heap(Heap* h) {
    free(h->key);
    free(h->left);
    free(h->right);
    free(h->dist);
}

/* All arrays are 1-based (index 0 is not used). Returns the total or NO_PLAN. */
long long best_stalls(int n, const int* parent, const int* gain, const int* lo, const int* hi) {
    Heap small = new_heap(n, gain, 1), large = new_heap(n, gain, -1);
    int* low = (int*)calloc(n + 1, sizeof(int));
    int* high = (int*)calloc(n + 1, sizeof(int));
    int* gone = (int*)calloc(n + 1, sizeof(int));
    int* least = (int*)calloc(n + 1, sizeof(int));
    int* most = (int*)calloc(n + 1, sizeof(int));
    long long fixed = 0;
    int possible = 1;
    for (int v = n; v >= 1; v--) {
        int smallest = join(&small, low[v], v), largest = join(&large, high[v], v);
        most[v]++;
        if (lo[v] > most[v] || hi[v] < least[v]) {
            possible = 0;
            break;
        }
        while (most[v] > hi[v]) {
            int x = smallest;
            smallest = join(&small, small.left[x], small.right[x]);
            if (gone[x]) continue;
            gone[x] = 1;
            most[v]--;
        }
        while (least[v] < lo[v]) {
            int x = largest;
            largest = join(&large, large.left[x], large.right[x]);
            if (gone[x]) continue;
            gone[x] = 1;
            fixed += gain[x];
            least[v]++;
        }
        int up = parent[v];
        most[up] += most[v];
        low[up] = join(&small, low[up], smallest);
        high[up] = join(&large, high[up], largest);
        least[up] += least[v];
    }
    for (int v = 1; v <= n; v++) {
        if (!gone[v] && gain[v] > 0) fixed += gain[v];
    }
    free_heap(&small);
    free_heap(&large);
    free(low);
    free(high);
    free(gone);
    free(least);
    free(most);
    return possible ? fixed : NO_PLAN;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* gain = (int*)calloc(n + 1, sizeof(int));
    int* lo = (int*)calloc(n + 1, sizeof(int));
    int* hi = (int*)calloc(n + 1, sizeof(int));
    for (int v = 2; v <= n; v++) scanf("%d", &parent[v]);
    for (int v = 1; v <= n; v++) {
        scanf("%d", &gain[v]);
        hi[v] = n;
    }
    for (int j = 0; j < m; j++) {
        int v;
        scanf("%d", &v);
        scanf("%d %d", &lo[v], &hi[v]);
    }
    long long best = best_stalls(n, parent, gain, lo, hi);
    if (best == NO_PLAN) printf("IMPOSSIBLE\n");
    else printf("%lld\n", best);
    free(parent);
    free(gain);
    free(lo);
    free(hi);
    return 0;
}
