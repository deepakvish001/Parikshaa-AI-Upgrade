#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define CELLS 2000000
static int left_of[CELLS], right_of[CELLS], len_of[CELLS], pre[CELLS], suf[CELLS], best_run[CELLS];
static int used_cells, seen_suf, seen_best;
static int larger(int a, int b) {
    return a > b ? a : b;
}
static int build(int l, int r) {
    int node = used_cells++;
    len_of[node] = r - l + 1;
    if (l < r) {
        int mid = (l + r) / 2;
        left_of[node] = build(l, mid);
        right_of[node] = build(mid + 1, r);
    }
    return node;
}
static int switch_on(int old, int l, int r, int at) {
    int node = used_cells++;
    len_of[node] = len_of[old];
    if (l == r) {
        pre[node] = suf[node] = best_run[node] = 1;
        return node;
    }
    int mid = (l + r) / 2;
    int a = left_of[old], b = right_of[old];
    if (at <= mid) a = switch_on(a, l, mid, at);
    else b = switch_on(b, mid + 1, r, at);
    left_of[node] = a;
    right_of[node] = b;
    pre[node] = pre[a] == len_of[a] ? len_of[a] + pre[b] : pre[a];
    suf[node] = suf[b] == len_of[b] ? len_of[b] + suf[a] : suf[b];
    best_run[node] = larger(larger(best_run[a], best_run[b]), suf[a] + pre[b]);
    return node;
}
static void collect(int node, int l, int r, int a, int b) {
    if (b < l || r < a) return;
    if (a <= l && r <= b) {
        seen_best = larger(larger(seen_best, best_run[node]), seen_suf + pre[node]);
        seen_suf = suf[node] == len_of[node] ? len_of[node] + seen_suf : suf[node];
        return;
    }
    int mid = (l + r) / 2;
    collect(left_of[node], l, mid, a, b);
    collect(right_of[node], mid + 1, r, a, b);
}
static int by_day(const void* a, const void* b) {
    const int* x = (const int*)a;
    const int* y = (const int*)b;
    return x[0] != y[0] ? x[0] - y[0] : x[1] - y[1];
}
/* tunnels: m pairs, flat. questions: q triples l r k, flat. Writes one day for each question into answers. */
void first_days(int n, int m, int q, const int* tunnels, const int* questions, int* answers) {
    int* parent = (int*)malloc((n + 1) * sizeof(int));
    int* size = (int*)malloc((n + 1) * sizeof(int));
    int* when = (int*)calloc(n + 1, sizeof(int));
    for (int i = 0; i <= n; i++) {
        parent[i] = i;
        size[i] = 1;
    }
    for (int day = 1; day <= m; day++) {
        int a = tunnels[2 * day - 2], b = tunnels[2 * day - 1];
        while (parent[a] != a) a = parent[a];
        while (parent[b] != b) b = parent[b];
        if (a == b) continue;
        if (size[a] < size[b]) {
            int t = a;
            a = b;
            b = t;
        }
        parent[b] = a;
        when[b] = day;
        size[a] += size[b];
    }
    int* pairs = (int*)malloc(2 * n * sizeof(int));
    int count = 0;
    for (int i = 1; i < n; i++) {
        int x = i, y = i + 1, latest = 0;
        while (x != y && (parent[x] != x || parent[y] != y)) {
            if (parent[x] == x || (parent[y] != y && when[y] < when[x])) {
                int t = x;
                x = y;
                y = t;
            }
            latest = larger(latest, when[x]);
            x = parent[x];
        }
        if (x == y) {
            pairs[2 * count] = latest;
            pairs[2 * count + 1] = i;
            count++;
        }
    }
    qsort(pairs, count, 2 * sizeof(int), by_day);
    int* roots = (int*)malloc((count + 1) * sizeof(int));
    used_cells = 0;
    roots[0] = build(1, n - 1);
    for (int i = 0; i < count; i++) roots[i + 1] = switch_on(roots[i], 1, n - 1, pairs[2 * i + 1]);
    for (int i = 0; i < q; i++) {
        int l = questions[3 * i], r = questions[3 * i + 1], need = questions[3 * i + 2] - 1;
        if (need == 0) {
            answers[i] = 0;
            continue;
        }
        int low = 1, high = count + 1;
        while (low < high) {
            int middle = (low + high) / 2;
            seen_suf = seen_best = 0;
            collect(roots[middle], 1, n - 1, l, r - 1);
            if (seen_best >= need) high = middle;
            else low = middle + 1;
        }
        answers[i] = low <= count ? pairs[2 * (low - 1)] : -1;
    }
    free(parent);
    free(size);
    free(when);
    free(pairs);
    free(roots);
}

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    int* tunnels = (int*)malloc((2 * m + 1) * sizeof(int));
    int* questions = (int*)malloc(3 * q * sizeof(int));
    int* answers = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < 2 * m; i++) scanf("%d", &tunnels[i]);
    for (int i = 0; i < 3 * q; i++) scanf("%d", &questions[i]);
    first_days(n, m, q, tunnels, questions, answers);
    for (int i = 0; i < q; i++) printf(i ? " %d" : "%d", answers[i]);
    printf("\n");
    free(tunnels);
    free(questions);
    free(answers);
    return 0;
}
