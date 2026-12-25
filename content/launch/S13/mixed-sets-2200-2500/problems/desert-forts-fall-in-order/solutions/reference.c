#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long a[11];
} Table;

static const long long* strength;

static int by_strength(const void* x, const void* y) {
    long long p = strength[*(const int*)x], q = strength[*(const int*)y];
    return (p > q) - (p < q);
}

/* the best split of k engines between two parts, for every k */
static Table join_tables(const Table* x, const Table* y, int engines) {
    Table z;
    for (int k = 0; k <= engines; k++) {
        z.a[k] = x->a[0] + y->a[k];
        for (int i = 1; i <= k; i++)
            if (x->a[i] + y->a[k - i] < z.a[k]) z.a[k] = x->a[i] + y->a[k - i];
    }
    return z;
}

/* s[1..n] are the strengths, road[i] < i is joined to i for i = 2..n. Returns the least loss. */
long long least_loss(int n, int engines, const long long* s, const int* road) {
    int* order = (int*)malloc((n + 1) * sizeof(int));
    int* begin = (int*)calloc(n + 2, sizeof(int));
    int* fill = (int*)calloc(n + 2, sizeof(int));
    int* kids = (int*)malloc((n + 1) * sizeof(int));
    Table* first = (Table*)calloc(n + 1, sizeof(Table));
    Table* either = (Table*)calloc(n + 1, sizeof(Table));
    Table* right = (Table*)calloc(n + 1, sizeof(Table));
    Table zero = {{0}}, after = zero, up = zero;
    for (int i = 2; i <= n; i++) {
        order[i - 2] = i;
        begin[road[i] + 1]++;
    }
    strength = s;
    qsort(order, n - 1, sizeof(int), by_strength);
    for (int v = 1; v <= n + 1; v++) {
        begin[v] += begin[v - 1];
        fill[v] = begin[v];
    }
    for (int i = 0; i < n - 1; i++) kids[fill[road[order[i]]]++] = order[i];
    for (int v = n; v >= 1; v--) {
        long long above = v > 1 ? s[road[v]] : 0;
        const int* list = kids + begin[v];
        int d = begin[v + 1] - begin[v];
        right[d] = zero;
        for (int i = d - 1; i >= 0; i--) right[i] = join_tables(&right[i + 1], &first[list[i]], engines);
        Table left = zero;
        after = right[0];
        for (int k = 0; k <= engines; k++) up.a[k] = after.a[k] + above;
        for (int i = 1; i <= d; i++) {
            int c = list[i - 1];
            long long high = s[c] > above ? s[c] : above;
            left = join_tables(&left, &either[c], engines);
            Table both = join_tables(&left, &right[i], engines);
            for (int k = 0; k <= engines; k++) {
                if (both.a[k] + s[c] < after.a[k]) after.a[k] = both.a[k] + s[c];
                if (both.a[k] + high < up.a[k]) up.a[k] = both.a[k] + high;
            }
        }
        for (int k = 0; k <= engines; k++) {
            after.a[k] += s[v];
            up.a[k] += s[v];
            if (k > 0 && left.a[k - 1] < after.a[k]) after.a[k] = left.a[k - 1];
            if (k > 0 && left.a[k - 1] < up.a[k]) up.a[k] = left.a[k - 1];
            first[v].a[k] = up.a[k];
            either[v].a[k] = up.a[k] < after.a[k] ? up.a[k] : after.a[k];
        }
    }
    free(order);
    free(begin);
    free(fill);
    free(kids);
    free(first);
    free(either);
    free(right);
    return after.a[engines];
}

int main(void) {
    int n, engines;
    if (scanf("%d %d", &n, &engines) != 2) return 0;
    long long* s = (long long*)calloc(n + 1, sizeof(long long));
    int* road = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%lld", &s[i]);
    for (int i = 2; i <= n; i++) scanf("%d", &road[i]);
    printf("%lld\n", least_loss(n, engines, s, road));
    free(s);
    free(road);
    return 0;
}
