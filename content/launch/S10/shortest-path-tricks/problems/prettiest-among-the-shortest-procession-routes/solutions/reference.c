#include <limits.h>

typedef struct { long long key; int node; } Item;

static int by_value(const void* a, const void* b) { return *(const int*)a - *(const int*)b; }

/* road i joins a[i] and b[i]. Returns the largest score, or -1. */
int best_view(int n, int m, const int* a, const int* b, const int* length, const int* view) {
    int* head = malloc((n + 1) * sizeof(int));
    int* nxt = malloc((2 * m + 1) * sizeof(int));
    int* to = malloc((2 * m + 1) * sizeof(int));
    int* len = malloc((2 * m + 1) * sizeof(int));
    int* seen = malloc((2 * m + 1) * sizeof(int));
    Item* heap = malloc((2 * m + 2) * sizeof(Item));
    long long* far = malloc((n + 1) * sizeof(long long));
    int* order = malloc((n + 1) * sizeof(int));
    int edges = 0, size = 0, count = 0, tight = 0;
    for (int i = 0; i <= n; i++) head[i] = -1, far[i] = LLONG_MAX;
    for (int i = 0; i < m; i++) {
        to[edges] = b[i]; len[edges] = length[i]; seen[edges] = view[i]; nxt[edges] = head[a[i]]; head[a[i]] = edges++;
        to[edges] = a[i]; len[edges] = length[i]; seen[edges] = view[i]; nxt[edges] = head[b[i]]; head[b[i]] = edges++;
    }
    far[1] = 0;
    heap[size++] = (Item){0, 1};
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
        order[count++] = u;
        for (int e = head[u]; e >= 0; e = nxt[e])
            if (far[u] + len[e] < far[to[e]]) {
                far[to[e]] = far[u] + len[e];
                Item x = {far[to[e]], to[e]};
                int j = size++;
                while (j && x.key < heap[(j - 1) / 2].key) {
                    heap[j] = heap[(j - 1) / 2];
                    j = (j - 1) / 2;
                }
                heap[j] = x;
            }
    }
    if (far[n] == LLONG_MAX) return -1;
    int* from = malloc((2 * m + 1) * sizeof(int));
    int* into = malloc((2 * m + 1) * sizeof(int));
    int* score = malloc((2 * m + 1) * sizeof(int));
    int* sorted = malloc((2 * m + 1) * sizeof(int));
    int* total = malloc((n + 1) * sizeof(int));
    for (int k = 0; k < count; k++) {
        int u = order[k];
        for (int e = head[u]; e >= 0; e = nxt[e])
            if (far[u] + len[e] == far[to[e]]) {
                from[tight] = u;
                into[tight] = to[e];
                score[tight] = sorted[tight] = seen[e];
                tight++;
            }
    }
    qsort(sorted, tight, sizeof(int), by_value);
    int low = 0, high = tight - 1;
    while (low < high) {
        int mid = (low + high + 1) / 2;
        for (int i = 0; i <= n; i++) total[i] = -n;
        total[1] = 0;
        for (int i = 0; i < tight; i++) {
            int value = total[from[i]] + (score[i] >= sorted[mid] ? 1 : -1);
            if (value > total[into[i]]) total[into[i]] = value;
        }
        if (total[n] >= 0) low = mid;
        else high = mid - 1;
    }
    return sorted[low];
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* a = malloc((m + 1) * sizeof(int));
    int* b = malloc((m + 1) * sizeof(int));
    int* len = malloc((m + 1) * sizeof(int));
    int* view = malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d %d %d", &a[i], &b[i], &len[i], &view[i]);
    printf("%d\n", best_view(n, m, a, b, len, view));
    return 0;
}
