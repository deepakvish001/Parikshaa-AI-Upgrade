#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int l, r, k;
} Query;

typedef struct {
    int left, right, head, tail, inner;
} Node;

static Node* tree_nodes;
static int used = 1, width = 1, run_now = 0, total_now = 0;

static int new_node(int a, int b, int front, int back, int tents) {
    Node z = {a, b, front, back, tents};
    tree_nodes[used] = z;
    return used++;
}

static int build(int low, int high) {
    if (low == high) return new_node(0, 0, 0, 0, 0);
    int mid = (low + high) / 2;
    int a = build(low, mid);
    int b = build(mid + 1, high);
    return new_node(a, b, 0, 0, 0);
}

static int put(int old, int low, int high, int at) {
    if (low == high) return new_node(0, 0, 1, 1, 0);
    int mid = (low + high) / 2, a = tree_nodes[old].left, b = tree_nodes[old].right;
    if (at <= mid) a = put(a, low, mid, at);
    else b = put(b, mid + 1, high, at);
    Node x = tree_nodes[a], y = tree_nodes[b];
    int size_a = mid - low + 1, size_b = high - mid, tents = x.inner + y.inner;
    if (x.head < size_a && y.head < size_b) tents += (x.tail + y.head) / width;
    return new_node(a, b, x.head == size_a ? size_a + y.head : x.head, y.tail == size_b ? size_b + x.tail : y.tail, tents);
}

static void walk(int x, int low, int high, int l, int r) {
    if (r < low || high < l) return;
    if (l <= low && high <= r) {
        int size = high - low + 1;
        if (tree_nodes[x].head == size) run_now += size;
        else {
            total_now += (run_now + tree_nodes[x].head) / width + tree_nodes[x].inner;
            run_now = tree_nodes[x].tail;
        }
        return;
    }
    int mid = (low + high) / 2;
    walk(tree_nodes[x].left, low, mid, l, r);
    walk(tree_nodes[x].right, mid + 1, high, l, r);
}

static const int* sort_height;

static int higher_first(const void* a, const void* b) {
    int x = sort_height[*(const int*)a], y = sort_height[*(const int*)b];
    return (x < y) - (x > y);
}

void highest_marks(int n, const int* height, int w, int q, const Query* queries, int* answers) {
    width = w;
    tree_nodes = (Node*)calloc(22 * n + 5, sizeof(Node));
    used = 1;
    int root = build(0, n - 1);
    int* order = (int*)malloc(n * sizeof(int));
    int* levels = (int*)malloc(n * sizeof(int));
    int* roots = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) order[i] = i;
    sort_height = height;
    qsort(order, n, sizeof(int), higher_first);
    int count = 0;
    for (int c = 0; c < n; c++) {
        int i = order[c];
        root = put(root, 0, n - 1, i);
        if (c + 1 == n || height[order[c + 1]] != height[i]) {
            levels[count] = height[i];
            roots[count++] = root;
        }
    }
    for (int j = 0; j < q; j++) {
        Query x = queries[j];
        if ((long long)x.k * w > x.r - x.l + 1) {
            answers[j] = -1;
            continue;
        }
        int first = 0, last = count - 1;
        while (first < last) {
            int mid = (first + last) / 2;
            run_now = total_now = 0;
            walk(roots[mid], 0, n - 1, x.l - 1, x.r - 1);
            if (total_now + run_now / w >= x.k) last = mid;
            else first = mid + 1;
        }
        answers[j] = levels[first];
    }
    free(tree_nodes);
    free(order);
    free(levels);
    free(roots);
}

int main(void) {
    int n, w, q;
    if (scanf("%d %d %d", &n, &w, &q) != 3) return 0;
    int* height = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &height[i]);
    Query* queries = (Query*)malloc(q * sizeof(Query));
    for (int i = 0; i < q; i++) scanf("%d %d %d", &queries[i].l, &queries[i].r, &queries[i].k);
    int* answers = (int*)calloc(q, sizeof(int));
    highest_marks(n, height, w, q, queries, answers);
    for (int i = 0; i < q; i++) printf("%d\n", answers[i]);
    free(height);
    free(queries);
    free(answers);
    return 0;
}
