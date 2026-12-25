#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Holds steps at 0..n-1; a node keeps the sum of its steps and the smallest prefix sum in it. */
typedef struct {
    int size;
    long long *total, *least;
} Tree;

static void pull(Tree* tree, int x) {
    long long first = tree->least[2 * x], second = tree->total[2 * x] + tree->least[2 * x + 1];
    tree->total[x] = tree->total[2 * x] + tree->total[2 * x + 1];
    tree->least[x] = first < second ? first : second;
}

static Tree new_tree(int n, const long long* steps) {
    Tree tree;
    tree.size = 1;
    while (tree.size < n) tree.size *= 2;
    tree.total = (long long*)calloc(2 * tree.size, sizeof(long long));
    tree.least = (long long*)calloc(2 * tree.size, sizeof(long long));
    for (int i = 0; i < n; i++) tree.total[tree.size + i] = tree.least[tree.size + i] = steps[i];
    for (int x = tree.size - 1; x; x--) pull(&tree, x);
    return tree;
}

static void add(Tree* tree, int at, long long by) {
    int x = tree->size + at;
    tree->total[x] += by;
    tree->least[x] += by;
    for (x /= 2; x; x /= 2) pull(tree, x);
}

/* smallest prefix sum that ends at 0..at */
static long long min_up_to(const Tree* tree, int at) {
    int x = tree->size + at;
    long long best = tree->total[x];
    for (; x > 1; x /= 2) {
        if (x & 1) {
            best += tree->total[x - 1];
            if (tree->least[x - 1] < best) best = tree->least[x - 1];
        }
    }
    return best;
}

/* smallest prefix sum that ends at 'at' or later */
static long long min_from(const Tree* tree, int at) {
    int x = tree->size + at;
    long long before = 0, run = tree->total[x], best = run;
    for (; x > 1; x /= 2) {
        if (x & 1) {
            before += tree->total[x - 1];
        } else {
            if (run + tree->least[x + 1] < best) best = run + tree->least[x + 1];
            run += tree->total[x + 1];
        }
    }
    return before + best;
}

typedef struct {
    int price, day;
} Offer;

static int by_price(const void* x, const void* y) {
    return ((const Offer*)y)->price - ((const Offer*)x)->price;
}

/* a[i], u[i] and p[i] belong to day i + 1. Returns the largest income. */
long long best_income(int n, int D, const int* a, const int* u, const int* p) {
    long long* ends = (long long*)malloc(n * sizeof(long long));
    long long* starts = (long long*)calloc(n, sizeof(long long));
    Offer* order = (Offer*)malloc(n * sizeof(Offer));
    for (int i = 0; i < n; i++) {
        ends[i] = a[i];
        if (i > D) starts[i] = -a[i - D - 1];
        order[i].price = p[i];
        order[i].day = i;
    }
    Tree end_tree = new_tree(n, ends), start_tree = new_tree(n, starts);
    qsort(order, n, sizeof(Offer), by_price);
    long long income = 0;
    for (int k = 0; k < n; k++) {
        int day = order[k].day;
        long long sold = min_from(&end_tree, day) + min_up_to(&start_tree, day);
        if (sold > u[day]) sold = u[day];
        income += sold * p[day];
        if (sold == 0) continue;
        add(&end_tree, day, -sold);
        if (day + 1 < n) add(&start_tree, day + 1, sold);
    }
    free(ends);
    free(starts);
    free(order);
    free(end_tree.total);
    free(end_tree.least);
    free(start_tree.total);
    free(start_tree.least);
    return income;
}

int main(void) {
    int n, D;
    if (scanf("%d %d", &n, &D) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    int* u = (int*)malloc(n * sizeof(int));
    int* p = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < n; i++) scanf("%d", &u[i]);
    for (int i = 0; i < n; i++) scanf("%d", &p[i]);
    printf("%lld\n", best_income(n, D, a, u, p));
    free(a);
    free(u);
    free(p);
    return 0;
}
