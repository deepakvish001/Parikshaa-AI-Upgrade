#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long d;
    int x;
} Item;
static Item heap[400000];
static int held;

static void push(long long d, int x) {
    int i = held++;
    while (i > 0 && heap[(i - 1) / 2].d > d) {
        heap[i] = heap[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    heap[i].d = d;
    heap[i].x = x;
}

static Item pop(void) {
    Item top = heap[0], last = heap[--held];
    int i = 0;
    while (2 * i + 1 < held) {
        int c = 2 * i + 1;
        if (c + 1 < held && heap[c + 1].d < heap[c].d) c++;
        if (heap[c].d >= last.d) break;
        heap[i] = heap[c];
        i = c;
    }
    heap[i] = last;
    return top;
}

static int by_key(const void* p, const void* q) {
    long long a = *(const long long*)p, b = *(const long long*)q;
    return (a > b) - (a < b);
}

static int ident(const long long* all, int k, long long key) {
    int lo = 0, hi = k - 1;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (all[mid] < key) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

/* lane i joins a[i] and b[i], costs len[i] and needs rail height h[i]. Returns the least effort or -1. */
long long cheapest_trip(int n, int m, const int* a, const int* b, const int* len, const int* h, int up, int down) {
    if (n == 1) return 0;
    long long big = 2000000;
    static long long all[50005], dist[50005], weight[200005];
    static int head[50005], next[200005], to[200005];
    for (int i = 0; i < m; i++) {
        all[2 * i] = a[i] * big + h[i];
        all[2 * i + 1] = b[i] * big + h[i];
    }
    qsort(all, 2 * m, sizeof(long long), by_key);
    int k = 0;
    for (int i = 0; i < 2 * m; i++)
        if (k == 0 || all[k - 1] != all[i]) all[k++] = all[i];
    memset(head, -1, sizeof(head));
    int e = 0;
    for (int i = 0; i < m; i++) {
        int p = ident(all, k, a[i] * big + h[i]);
        int q = ident(all, k, b[i] * big + h[i]);
        to[e] = q; weight[e] = len[i]; next[e] = head[p]; head[p] = e++;
        to[e] = p; weight[e] = len[i]; next[e] = head[q]; head[q] = e++;
    }
    for (int i = 0; i + 1 < k; i++)
        if (all[i] / big == all[i + 1] / big) {
            long long gap = all[i + 1] - all[i];
            to[e] = i + 1; weight[e] = gap * up; next[e] = head[i]; head[i] = e++;
            to[e] = i; weight[e] = gap * down; next[e] = head[i + 1]; head[i + 1] = e++;
        }
    held = 0;
    for (int i = 0; i < k; i++) {
        dist[i] = 1LL << 62;
        if (all[i] / big == 1) {
            dist[i] = 0;
            push(0, i);
        }
    }
    while (held > 0) {
        Item top = pop();
        if (top.d > dist[top.x]) continue;
        if (all[top.x] / big == n) return top.d;
        for (int j = head[top.x]; j >= 0; j = next[j])
            if (top.d + weight[j] < dist[to[j]]) {
                dist[to[j]] = top.d + weight[j];
                push(dist[to[j]], to[j]);
            }
    }
    return -1;
}

int main(void) {
    int n, m, up, down;
    if (scanf("%d %d %d %d", &n, &m, &up, &down) != 4) return 0;
    int *a = malloc((m + 1) * sizeof(int)), *b = malloc((m + 1) * sizeof(int));
    int *len = malloc((m + 1) * sizeof(int)), *h = malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d %d %d", &a[i], &b[i], &len[i], &h[i]);
    printf("%lld\n", cheapest_trip(n, m, a, b, len, h, up, down));
    free(a); free(b); free(len); free(h);
    return 0;
}
