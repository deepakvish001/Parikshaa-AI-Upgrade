#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int* day;
    int* count;
    int len, cap;
} History;

static void record(History* h, int day, int count) {
    if (h->len == h->cap) {
        h->cap = h->cap ? 2 * h->cap : 2;
        h->day = (int*)realloc(h->day, h->cap * sizeof(int));
        h->count = (int*)realloc(h->count, h->cap * sizeof(int));
    }
    h->day[h->len] = day;
    h->count[h->len++] = count;
}

static int first_at_least(const int* v, int size, int x) {
    int lo = 0, hi = size;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (v[mid] < x) lo = mid + 1; else hi = mid;
    }
    return lo;
}

void first_days(const int* verified, int n, int (*friendships)[2], int m, int (*questions)[2], int q, int* answers) {
    int* parent = (int*)malloc((n + 1) * sizeof(int));
    int* joined = (int*)calloc(n + 1, sizeof(int));
    int* size = (int*)malloc((n + 1) * sizeof(int));
    History* h = (History*)calloc(n + 1, sizeof(History));
    for (int i = 0; i <= n; i++) {
        parent[i] = i;
        size[i] = 1;
        record(&h[i], 0, i == 0 ? 0 : verified[i - 1]);
    }
    for (int day = 1; day <= m; day++) {
        int a = friendships[day - 1][0], b = friendships[day - 1][1];
        while (parent[a] != a) a = parent[a];
        while (parent[b] != b) b = parent[b];
        if (a == b) continue;
        if (size[a] < size[b]) {
            int hold = a;
            a = b;
            b = hold;
        }
        parent[b] = a;
        joined[b] = day;
        size[a] += size[b];
        record(&h[a], day, h[a].count[h[a].len - 1] + h[b].count[h[b].len - 1]);
    }
    for (int i = 0; i < q; i++) {
        int x = questions[i][0], s = questions[i][1], since = 0;
        while (1) {
            int at = first_at_least(h[x].count, h[x].len, s);
            int from = first_at_least(h[x].day, h[x].len, since);
            if (from > at) at = from;
            if (at < h[x].len) {
                answers[i] = h[x].day[at];
                break;
            }
            if (parent[x] == x) {
                answers[i] = -1;
                break;
            }
            since = joined[x];
            x = parent[x];
        }
    }
    free(parent);
    free(joined);
    free(size);
}

int main(void) {
    int n, m, q;
    static int verified[30005], friendships[30005][2], questions[30005][2], answers[30005];
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &verified[i]);
    for (int i = 0; i < m; i++) scanf("%d %d", &friendships[i][0], &friendships[i][1]);
    for (int i = 0; i < q; i++) scanf("%d %d", &questions[i][0], &questions[i][1]);
    first_days(verified, n, friendships, m, questions, q, answers);
    for (int i = 0; i < q; i++) printf("%d\n", answers[i]);
    return 0;
}
