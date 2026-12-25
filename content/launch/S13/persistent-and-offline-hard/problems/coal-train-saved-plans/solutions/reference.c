#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int left, right, number;
    long long total;
} Node;

static int by_size(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}

/* Line i has kind[i], the old plan plan[i] and value[i] (x or w, else 0). Fills answers and returns how many. */
int answer_cage(int q, const int* kind, const int* plan, const long long* value, int* answers) {
    long long* values = (long long*)malloc((q + 1) * sizeof(long long));
    int many = 0, distinct = 1, nodes = 1, used = 1, plans = 1, done = 0;
    for (int i = 0; i < q; i++)
        if (kind[i] <= 2) values[many++] = value[i];
    if (many == 0) values[many++] = 1;
    qsort(values, many, sizeof(long long), by_size);
    for (int i = 1; i < many; i++)
        if (values[i] != values[distinct - 1]) values[distinct++] = values[i];
    /* the tree of wagons; node 0 is no wagon */
    int* parent = (int*)calloc(q + 1, sizeof(int));
    int* jump = (int*)calloc(q + 1, sizeof(int));
    int* depth = (int*)calloc(q + 1, sizeof(int));
    int* root = (int*)calloc(q + 1, sizeof(int));
    /* the count trees; tree node 0 is empty */
    Node* tree = (Node*)calloc((size_t)many * 18 + 1, sizeof(Node));
    /* each plan: its two end nodes and the top node of the path */
    int* front = (int*)calloc(q + 1, sizeof(int));
    int* back = (int*)calloc(q + 1, sizeof(int));
    int* top = (int*)calloc(q + 1, sizeof(int));
    for (int i = 0; i < q; i++) {
        int k = kind[i], p = plan[i];
        long long x = value[i];
        int f = front[p], b = back[p], t = top[p];
        if (k == 6) {
            const Node *c = tree + root[f], *d = tree + root[b], *e = tree + root[t], *g = tree + root[parent[t]];
            int lo = 0, hi = distinct - 1;
            long long taken = 0;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                const Node *c1 = tree + c->left, *d1 = tree + d->left, *e1 = tree + e->left, *g1 = tree + g->left;
                long long weight = c1->total + d1->total - e1->total - g1->total;
                if (weight <= x) {
                    x -= weight;
                    taken += c1->number + d1->number - e1->number - g1->number;
                    c = tree + c->right;
                    d = tree + d->right;
                    e = tree + e->right;
                    g = tree + g->right;
                    lo = mid + 1;
                } else {
                    c = c1;
                    d = d1;
                    e = e1;
                    g = g1;
                    hi = mid;
                }
            }
            long long same = c->number + d->number - e->number - g->number;
            long long fit = x / values[lo];
            taken += same < fit ? same : fit;
            answers[done++] = (int)taken;
            continue;
        }
        if (k <= 2) {
            int u = k == 1 ? f : b;
            int node = nodes++;
            parent[node] = u;
            depth[node] = depth[u] + 1;
            int j = jump[u];
            jump[node] = depth[u] - depth[j] == depth[j] - depth[jump[j]] ? jump[j] : u;
            int old = root[u], lo = 0, hi = distinct - 1;
            root[node] = used;
            while (1) {
                Node* fresh = tree + used++;
                *fresh = tree[old];
                fresh->number++;
                fresh->total += x;
                if (lo == hi) break;
                int mid = (lo + hi) / 2;
                if (x <= values[mid]) {
                    old = fresh->left;
                    fresh->left = used;
                    hi = mid;
                } else {
                    old = fresh->right;
                    fresh->right = used;
                    lo = mid + 1;
                }
            }
            if (f == 0) f = b = t = node;
            else if (k == 1) f = node;
            else b = node;
        } else if (k == 5) {
            int swap = f;
            f = b;
            b = swap;
        } else if (f == b) {
            f = b = t = 0;
        } else {
            /* `end` loses its wagon, `other` is the far end */
            int end = k == 3 ? f : b, other = k == 3 ? b : f;
            if (end == t) {
                int want = depth[end] + 1;
                end = other;
                while (depth[end] > want) end = depth[jump[end]] >= want ? jump[end] : parent[end];
                t = end;
            } else {
                end = parent[end];
            }
            if (k == 3) f = end;
            else b = end;
        }
        front[plans] = f;
        back[plans] = b;
        top[plans++] = t;
    }
    free(values);
    free(parent);
    free(jump);
    free(depth);
    free(root);
    free(tree);
    free(front);
    free(back);
    free(top);
    return done;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    int* kind = (int*)malloc(q * sizeof(int));
    int* plan = (int*)malloc(q * sizeof(int));
    int* answers = (int*)malloc(q * sizeof(int));
    long long* value = (long long*)calloc(q, sizeof(long long));
    for (int i = 0; i < q; i++) {
        scanf("%d %d", &kind[i], &plan[i]);
        if (kind[i] <= 2 || kind[i] == 6) scanf("%lld", &value[i]);
    }
    int done = answer_cage(q, kind, plan, value, answers);
    for (int i = 0; i < done; i++) printf("%d\n", answers[i]);
    free(kind);
    free(plan);
    free(answers);
    free(value);
    return 0;
}
