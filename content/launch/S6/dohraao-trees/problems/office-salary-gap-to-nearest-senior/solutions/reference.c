#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* C has no ordered set: count the salaries of the path in a Fenwick tree over all sorted salaries. */
static int values[100005];
static int fen[100005];

static int by_number(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}

static void change(int m, int at, int by) {
    for (; at <= m; at += at & -at) fen[at] += by;
}

static int upto(int at) {
    int s = 0;
    for (; at > 0; at -= at & -at) s += fen[at];
    return s;
}

static int kth(int m, int k) {
    int at = 0;
    for (int step = 1 << 17; step; step >>= 1) {
        if (at + step <= m && fen[at + step] < k) {
            at += step;
            k -= fen[at];
        }
    }
    return at + 1;
}

static int place(int m, int v) {
    int low = 1, high = m;
    while (low < high) {
        int mid = (low + high) / 2;
        if (values[mid] < v) low = mid + 1;
        else high = mid;
    }
    return low;
}

long long total_gap(int n, const int* parent, const int* salary) {
    int* first = (int*)calloc(n + 1, sizeof(int));
    int* next = (int*)calloc(n + 1, sizeof(int));
    int* stack = (int*)calloc(2 * n + 1, sizeof(int));
    for (int i = n; i >= 2; i--) {
        next[i] = first[parent[i]];
        first[parent[i]] = i;
    }
    for (int i = 1; i <= n; i++) values[i] = salary[i];
    qsort(values + 1, n, sizeof(int), by_number);
    long long total = 0;
    int size = 0, inside = 0;
    stack[size++] = 1;
    while (size) {
        int node = stack[--size];
        if (node < 0) {
            change(n, place(n, salary[-node]), -1);
            inside--;
            continue;
        }
        int mine = salary[node], at = place(n, mine);
        if (inside) {
            long long best = 1LL << 60;
            int below = upto(at - 1);
            if (below < inside) best = values[kth(n, below + 1)] - (long long)mine;
            if (below) {
                long long d = mine - (long long)values[kth(n, below)];
                if (d < best) best = d;
            }
            total += best;
        }
        change(n, at, 1);
        inside++;
        stack[size++] = -node;
        for (int c = first[node]; c; c = next[c]) stack[size++] = c;
    }
    free(first);
    free(next);
    free(stack);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* salary = (int*)calloc(n + 1, sizeof(int));
    int* parent = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) if (scanf("%d", &salary[i]) != 1) return 0;
    for (int i = 2; i <= n; i++) if (scanf("%d", &parent[i]) != 1) return 0;
    printf("%lld\n", total_gap(n, parent, salary));
    free(salary);
    free(parent);
    return 0;
}
