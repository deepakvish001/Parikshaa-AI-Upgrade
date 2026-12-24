#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int tree[30001], limit_n;
static void add_at(int i, int v) {
    for (; i <= limit_n; i += i & -i) tree[i] += v;
}
static int upto(int i) {
    int s = 0;
    for (; i; i &= i - 1) s += tree[i];
    return s;
}
typedef struct {
    int id, pos;
} Entry;
static int cmp_entry(const void* a, const void* b) {
    const Entry* x = (const Entry*)a;
    const Entry* y = (const Entry*)b;
    if (x->id != y->id) return x->id < y->id ? -1 : 1;
    return x->pos - y->pos;
}

void once_only(int n, const int* ids, int q, const int (*queries)[2], int* answers) {
    limit_n = n;
    Entry* e = (Entry*)malloc(n * sizeof(Entry));
    for (int i = 0; i < n; i++) e[i] = (Entry){ids[i], i + 1};
    qsort(e, n, sizeof(Entry), cmp_entry);
    int* prev = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i < n; i++)
        if (e[i].id == e[i - 1].id) prev[e[i].pos] = e[i - 1].pos;
    int* head = (int*)calloc(n + 1, sizeof(int));
    int* next = (int*)calloc(q, sizeof(int));
    for (int j = 0; j < q; j++) {
        int r = queries[j][1];
        next[j] = head[r];
        head[r] = j + 1;
    }
    for (int r = 1; r <= n; r++) {
        int p1 = prev[r], p2 = p1 ? prev[p1] : 0;
        if (p1) add_at(p1, -2);
        if (p2) add_at(p2, 1);
        add_at(r, 1);
        for (int j = head[r]; j; j = next[j - 1])
            answers[j - 1] = upto(r) - upto(queries[j - 1][0] - 1);
    }
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* ids = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &ids[i]);
    int (*queries)[2] = malloc(q * sizeof(*queries));
    for (int i = 0; i < q; i++) scanf("%d %d", &queries[i][0], &queries[i][1]);
    int* answers = (int*)calloc(q, sizeof(int));
    once_only(n, ids, q, (const int(*)[2])queries, answers);
    for (int i = 0; i < q; i++) printf("%d\n", answers[i]);
    return 0;
}
