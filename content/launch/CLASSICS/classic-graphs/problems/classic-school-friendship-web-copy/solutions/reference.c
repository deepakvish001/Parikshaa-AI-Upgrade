#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct Node {
    int val;
    int degree;
    struct Node** neighbors;
};

static struct Node* new_node(int val, int degree) {
    struct Node* made = (struct Node*)malloc(sizeof(struct Node));
    made->val = val;
    made->degree = degree;
    made->neighbors = (struct Node**)calloc(degree + 1, sizeof(struct Node*));
    return made;
}

/* Return the copy of this node; every node reachable from it must be copied.
   Values are from 1 to 10000. new_node(val, degree) makes a node. */
struct Node* clone_graph(struct Node* node) {
    static struct Node* copies[10001];
    static struct Node* order[10001];
    int count = 1;
    order[0] = node;
    copies[node->val] = new_node(node->val, node->degree);
    for (int at = 0; at < count; at++) {
        struct Node* old = order[at];
        for (int i = 0; i < old->degree; i++) {
            struct Node* other = old->neighbors[i];
            if (copies[other->val] == NULL) {
                copies[other->val] = new_node(other->val, other->degree);
                order[count++] = other;
            }
            copies[old->val]->neighbors[i] = copies[other->val];
        }
    }
    return copies[node->val];
}

static int by_value(const void* a, const void* b) {
    return *(const int*)a - *(const int*)b;
}

static int by_address(const void* a, const void* b) {
    size_t x = (size_t)*(struct Node* const*)a, y = (size_t)*(struct Node* const*)b;
    return (x > y) - (x < y);
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* a = (int*)malloc((m + 1) * sizeof(int));
    int* b = (int*)malloc((m + 1) * sizeof(int));
    int* degree = (int*)calloc(n + 1, sizeof(int));
    for (int k = 0; k < m; k++) {
        if (scanf("%d %d", &a[k], &b[k]) != 2) return 0;
        degree[a[k]]++;
        degree[b[k]]++;
    }
    struct Node** nodes = (struct Node**)malloc((n + 1) * sizeof(struct Node*));
    struct Node** originals = (struct Node**)malloc((n + 1) * sizeof(struct Node*));
    for (int i = 0; i <= n; i++) originals[i] = nodes[i] = new_node(i, degree[i]);
    int* filled = (int*)calloc(n + 1, sizeof(int));
    for (int k = 0; k < m; k++) {
        nodes[a[k]]->neighbors[filled[a[k]]++] = nodes[b[k]];
        nodes[b[k]]->neighbors[filled[b[k]]++] = nodes[a[k]];
    }
    qsort(originals, n + 1, sizeof(struct Node*), by_address);
    struct Node* copy = clone_graph(nodes[1]);
    struct Node** found = (struct Node**)calloc(n + 1, sizeof(struct Node*));
    struct Node** order = (struct Node**)malloc((n + 1) * sizeof(struct Node*));
    int count = 0;
    int good = copy != NULL && !bsearch(&copy, originals, n + 1, sizeof(struct Node*), by_address) && copy->val == 1;
    if (good) {
        found[1] = copy;
        order[count++] = copy;
    }
    for (int at = 0; good && at < count; at++) {
        for (int i = 0; i < order[at]->degree; i++) {
            struct Node* y = order[at]->neighbors[i];
            if (y == NULL || bsearch(&y, originals, n + 1, sizeof(struct Node*), by_address) || y->val < 1 || y->val > n ||
                (found[y->val] && found[y->val] != y)) {
                good = 0;
                break;
            }
            if (!found[y->val]) {
                found[y->val] = y;
                order[count++] = y;
            }
        }
    }
    if (!good || count != n) {
        printf("not a deep copy\n");
        return 0;
    }
    int* values = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 1; i <= n; i++) {
        int d = found[i]->degree;
        for (int j = 0; j < d; j++) values[j] = found[i]->neighbors[j]->val;
        qsort(values, d, sizeof(int), by_value);
        printf("%d", d);
        for (int j = 0; j < d; j++) printf(" %d", values[j]);
        printf("\n");
    }
    return 0;
}
