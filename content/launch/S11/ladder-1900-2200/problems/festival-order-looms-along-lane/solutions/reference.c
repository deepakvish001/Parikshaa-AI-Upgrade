#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* x, const void* y) {
    int a = *(const int*)x, b = *(const int*)y;
    return (a > b) - (a < b);
}

struct node { int left, right, count; };

/* parent[i] and reach[i] are for house i, 1..n. questions holds q triples u v c. Writes q sizes into out. */
void biggest_order(int n, int q, const int* parent, const int* reach, const int* questions, int* out) {
    int* values = malloc(n * sizeof(int));
    memcpy(values, reach + 1, n * sizeof(int));
    qsort(values, n, sizeof(int), by_value);
    int m = 0;
    for (int i = 0; i < n; i++)
        if (i == 0 || values[i] != values[i - 1]) values[m++] = values[i];
    int top = m - 1, used = 1;
    int* size = malloc((n + 1) * sizeof(int));
    int* heavy = calloc(n + 1, sizeof(int));
    int* head = calloc(n + 1, sizeof(int));
    int* depth = calloc(n + 1, sizeof(int));
    int* roots = calloc(n + 1, sizeof(int));
    struct node* t = calloc((size_t)n * 18 + 2, sizeof(struct node));
    for (int v = 0; v <= n; v++) size[v] = 1;
    for (int v = n; v > 1; v--) {
        int p = parent[v];
        size[p] += size[v];
        if (!heavy[p] || size[v] > size[heavy[p]]) heavy[p] = v;
    }
    head[1] = 1;
    for (int v = 1; v <= n; v++) {
        int p = parent[v];
        if (v > 1) {
            head[v] = heavy[p] == v ? head[p] : v;
            depth[v] = depth[p] + 1;
        }
        int at = (int*)bsearch(&reach[v], values, m, sizeof(int), by_value) - values;
        int old = roots[p], lo = 0, hi = top;
        roots[v] = used;
        while (1) {
            int now = used++;
            t[now] = t[old];
            t[now].count++;
            if (lo == hi) break;
            int mid = (lo + hi) / 2;
            if (at <= mid) {
                old = t[now].left;
                t[now].left = used;
                hi = mid;
            } else {
                old = t[now].right;
                t[now].right = used;
                lo = mid + 1;
            }
        }
    }
    for (int i = 0; i < q; i++) {
        int u = questions[3 * i], v = questions[3 * i + 1], c = questions[3 * i + 2];
        int x = u, y = v;
        while (head[x] != head[y]) {
            if (depth[head[x]] < depth[head[y]]) {
                int s = x;
                x = y;
                y = s;
            }
            x = parent[head[x]];
        }
        int meet = depth[x] < depth[y] ? x : y;
        int a = roots[u], b = roots[v], d = roots[meet], e = roots[parent[meet]];
        int lo = 0, hi = top, above = 0, best = 0;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            int here = above + t[t[a].right].count + t[t[b].right].count - t[t[d].right].count - t[t[e].right].count;
            int fit = values[mid + 1] / c;
            if (here <= fit) {
                if (here > best) best = here;
                above = here;
                a = t[a].left, b = t[b].left, d = t[d].left, e = t[e].left, hi = mid;
            } else {
                if (fit > best) best = fit;
                a = t[a].right, b = t[b].right, d = t[d].right, e = t[e].right, lo = mid + 1;
            }
        }
        int here = above + t[a].count + t[b].count - t[d].count - t[e].count;
        int last = values[lo] / c;
        if (here < last) last = here;
        out[i] = last > best ? last : best;
    }
    free(values);
    free(size);
    free(heavy);
    free(head);
    free(depth);
    free(roots);
    free(t);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* reach = calloc(n + 1, sizeof(int));
    int* parent = calloc(n + 1, sizeof(int));
    int* questions = malloc(3 * q * sizeof(int));
    int* out = calloc(q, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &reach[i]);
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    for (int i = 0; i < 3 * q; i++) scanf("%d", &questions[i]);
    biggest_order(n, q, parent, reach, questions, out);
    for (int i = 0; i < q; i++) printf("%d\n", out[i]);
    return 0;
}
