#include <limits.h>

typedef struct { long long key; int node; } Item;

static void push(Item* heap, int* size, Item x) {
    int j = (*size)++;
    while (j && x.key < heap[(j - 1) / 2].key) {
        heap[j] = heap[(j - 1) / 2];
        j = (j - 1) / 2;
    }
    heap[j] = x;
}

/* road i joins a[i] and b[i] with length w[i]. Writes the k values into out. */
void nearest_post(int n, int m, int k, const int* posts, const int* a, const int* b, const int* w, long long* out) {
    int* head = malloc((n + 1) * sizeof(int));
    int* nxt = malloc((2 * m + 1) * sizeof(int));
    int* to = malloc((2 * m + 1) * sizeof(int));
    int* len = malloc((2 * m + 1) * sizeof(int));
    int* owner = malloc((n + 1) * sizeof(int));
    long long* far = malloc((n + 1) * sizeof(long long));
    Item* heap = malloc((n + 2 * m + 2) * sizeof(Item));
    int edges = 0, size = 0;
    for (int i = 0; i <= n; i++) head[i] = -1, owner[i] = -1, far[i] = LLONG_MAX;
    for (int i = 0; i < m; i++) {
        to[edges] = b[i]; len[edges] = w[i]; nxt[edges] = head[a[i]]; head[a[i]] = edges++;
        to[edges] = a[i]; len[edges] = w[i]; nxt[edges] = head[b[i]]; head[b[i]] = edges++;
    }
    for (int i = 0; i < k; i++) {
        far[posts[i]] = 0;
        owner[posts[i]] = i;
        push(heap, &size, (Item){0, posts[i]});
        out[i] = LLONG_MAX;
    }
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
        if (top.key != far[u]) continue;
        for (int e = head[u]; e >= 0; e = nxt[e])
            if (far[u] + len[e] < far[to[e]]) {
                far[to[e]] = far[u] + len[e];
                owner[to[e]] = owner[u];
                push(heap, &size, (Item){far[to[e]], to[e]});
            }
    }
    for (int i = 0; i < m; i++) {
        int x = owner[a[i]], y = owner[b[i]];
        if (x != y && x >= 0 && y >= 0) {
            long long through = far[a[i]] + w[i] + far[b[i]];
            if (through < out[x]) out[x] = through;
            if (through < out[y]) out[y] = through;
        }
    }
    for (int i = 0; i < k; i++)
        if (out[i] == LLONG_MAX) out[i] = -1;
}

int main(void) {
    int n, m, k;
    if (scanf("%d %d %d", &n, &m, &k) != 3) return 0;
    int* posts = malloc(k * sizeof(int));
    int* a = malloc((m + 1) * sizeof(int));
    int* b = malloc((m + 1) * sizeof(int));
    int* w = malloc((m + 1) * sizeof(int));
    long long* out = malloc(k * sizeof(long long));
    for (int i = 0; i < k; i++) scanf("%d", &posts[i]);
    for (int i = 0; i < m; i++) scanf("%d %d %d", &a[i], &b[i], &w[i]);
    nearest_post(n, m, k, posts, a, b, w, out);
    for (int i = 0; i < k; i++) printf("%lld%c", out[i], i + 1 < k ? ' ' : '\n');
    return 0;
}
