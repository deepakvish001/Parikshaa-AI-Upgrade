#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static void add(long long* tree, int n, int i, long long delta) {
    for (; i <= n; i += i & -i) tree[i] += delta;
}

static long long prefix(const long long* tree, int i) {
    long long total = 0;
    for (; i; i &= i - 1) total += tree[i];
    return total;
}

/* Plan k (1..m) is (p[k], h[k], x[k]); question j is (v[j], l[j], r[j]). Write the answers. */
void plan_totals(int n, const int* load, int m, const int* p, const int* h, const int* x,
                 int q, const int* v, const int* l, const int* r, long long* answer) {
    int* child = (int*)malloc((m + 1) * sizeof(int));
    int* sibling = (int*)malloc((m + 1) * sizeof(int));
    int* head = (int*)malloc((m + 1) * sizeof(int));
    int* next = (int*)malloc(q * sizeof(int));
    for (int k = 0; k <= m; k++) child[k] = head[k] = -1;
    for (int k = 1; k <= m; k++) {
        sibling[k] = child[p[k]];
        child[p[k]] = k;
    }
    for (int j = 0; j < q; j++) {
        next[j] = head[v[j]];
        head[v[j]] = j;
    }
    int* value = (int*)calloc(n + 1, sizeof(int));
    int* old = (int*)calloc(m + 1, sizeof(int));
    long long* tree = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 1; i <= n; i++) {
        value[i] = load[i - 1];
        add(tree, n, i, value[i]);
    }
    int* stack = (int*)malloc((2 * m + 2) * sizeof(int));
    int top = 0;
    stack[top++] = 0;
    while (top > 0) {
        int k = stack[--top];
        if (k >= 0) {
            if (k) {
                old[k] = value[h[k]];
                add(tree, n, h[k], x[k] - value[h[k]]);
                value[h[k]] = x[k];
                stack[top++] = ~k;
            }
            for (int j = head[k]; j >= 0; j = next[j]) answer[j] = prefix(tree, r[j]) - prefix(tree, l[j] - 1);
            for (int c = child[k]; c >= 0; c = sibling[c]) stack[top++] = c;
        } else {
            k = ~k;
            add(tree, n, h[k], old[k] - value[h[k]]);
            value[h[k]] = old[k];
        }
    }
    free(child);
    free(sibling);
    free(head);
    free(next);
    free(value);
    free(old);
    free(tree);
    free(stack);
}

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    int* load = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &load[i]);
    int* p = (int*)calloc(m + 1, sizeof(int));
    int* h = (int*)calloc(m + 1, sizeof(int));
    int* x = (int*)calloc(m + 1, sizeof(int));
    for (int k = 1; k <= m; k++) scanf("%d %d %d", &p[k], &h[k], &x[k]);
    int* v = (int*)malloc(q * sizeof(int));
    int* l = (int*)malloc(q * sizeof(int));
    int* r = (int*)malloc(q * sizeof(int));
    for (int j = 0; j < q; j++) scanf("%d %d %d", &v[j], &l[j], &r[j]);
    long long* answer = (long long*)calloc(q, sizeof(long long));
    plan_totals(n, load, m, p, h, x, q, v, l, r, answer);
    for (int j = 0; j < q; j++) printf("%lld ", answer[j]);
    printf("\n");
    return 0;
}
