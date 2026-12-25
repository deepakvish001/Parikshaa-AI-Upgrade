#include <limits.h>
#include <stdlib.h>

typedef struct { long long key; int node; } Item;

/* road i joins a[i] and b[i]; shepherd j lives in s[j] and leaves at r[j]. Returns twice the minute, or -1. */
long long earliest_meeting(int n, int m, int k, const int* a, const int* b, const int* length, const int* s, const int* r) {
    const long long none = LLONG_MAX / 4;
    int* head = malloc((n + 1) * sizeof(int));
    int* nxt = malloc((2 * m + 1) * sizeof(int));
    int* to = malloc((2 * m + 1) * sizeof(int));
    int* len = malloc((2 * m + 1) * sizeof(int));
    long long* at = malloc((size_t)(n + 1) * k * sizeof(long long));
    Item* heap = malloc((2 * m + 2) * sizeof(Item));
    int edges = 0;
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int i = 0; i < m; i++) {
        to[edges] = b[i]; len[edges] = length[i]; nxt[edges] = head[a[i]]; head[a[i]] = edges++;
        to[edges] = a[i]; len[edges] = length[i]; nxt[edges] = head[b[i]]; head[b[i]] = edges++;
    }
    for (int i = 0; i < (n + 1) * k; i++) at[i] = none;
    for (int p = 0; p < k; p++) {
        int size = 0;
        at[s[p] * k + p] = r[p];
        heap[size++] = (Item){r[p], s[p]};
        while (size) {
            Item top = heap[0], last = heap[--size];
            int i = 0;
            while (2 * i + 1 < size) {
                int c = 2 * i + 1;
                if (c + 1 < size && heap[c + 1].key < heap[c].key) c++;
                if (heap[c].key >= last.key) break;
                heap[i] = heap[c];
                i = c;
            }
            heap[i] = last;
            int u = top.node;
            if (top.key != at[u * k + p]) continue;
            for (int e = head[u]; e >= 0; e = nxt[e]) {
                long long value = top.key + len[e];
                if (value >= at[to[e] * k + p]) continue;
                at[to[e] * k + p] = value;
                int j = size++;
                while (j && value < heap[(j - 1) / 2].key) {
                    heap[j] = heap[(j - 1) / 2];
                    j = (j - 1) / 2;
                }
                heap[j] = (Item){value, to[e]};
            }
        }
    }
    long long best = none;
    for (int v = 1; v <= n; v++) {
        long long worst = 0;
        for (int p = 0; p < k; p++)
            if (at[v * k + p] > worst) worst = at[v * k + p];
        if (worst < none && 2 * worst < best) best = 2 * worst;
    }
    long long first[12], second[12];
    for (int e = 0; e < m; e++) {
        for (int i = 0; i < k; i++) {
            long long x = at[a[e] * k + i], y = at[b[e] * k + i];
            int j = i;
            while (j > 0 && first[j - 1] < x) {
                first[j] = first[j - 1];
                second[j] = second[j - 1];
                j--;
            }
            first[j] = x;
            second[j] = y;
        }
        if (first[0] >= none) continue;
        long long behind = second[0];
        for (int i = 1; i < k; i++)
            if (second[i] > behind) {
                if (first[i] + behind + length[e] < best) best = first[i] + behind + length[e];
                behind = second[i];
            }
    }
    return best == none ? -1 : best;
}

int main(void) {
    int n, m, k;
    if (scanf("%d %d %d", &n, &m, &k) != 3) return 0;
    int* a = malloc((m + 1) * sizeof(int));
    int* b = malloc((m + 1) * sizeof(int));
    int* len = malloc((m + 1) * sizeof(int));
    int s[12], r[12];
    for (int i = 0; i < m; i++) scanf("%d %d %d", &a[i], &b[i], &len[i]);
    for (int i = 0; i < k; i++) scanf("%d %d", &s[i], &r[i]);
    printf("%lld\n", earliest_meeting(n, m, k, a, b, len, s, r));
    return 0;
}
