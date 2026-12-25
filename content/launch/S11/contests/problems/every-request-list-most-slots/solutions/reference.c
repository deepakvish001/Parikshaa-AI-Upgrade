#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define P 998244353LL
#define H ((P + 1) / 2)
static int size = 1, depth = 0;
static long long *total, *lazy;

static void apply(int node, long long f) {
    total[node] = total[node] * f % P;
    lazy[node] = lazy[node] * f % P;
}

static void push(int node) {
    if (lazy[node] == 1) return;
    apply(2 * node, lazy[node]);
    apply(2 * node + 1, lazy[node]);
    lazy[node] = 1;
}

static long long take_and_halve(int p) {
    int leaf = size + p, node = 1;
    long long sum = 0;
    for (int shift = depth - 1; shift >= 0; shift--) {
        push(node);
        node = leaf >> shift;
        if (node & 1) {
            sum += total[node - 1];
            apply(node - 1, H);
        }
    }
    sum = (sum + total[leaf]) % P;
    total[leaf] = total[leaf] * H % P;
    for (node = leaf >> 1; node; node >>= 1) total[node] = (total[2 * node] + total[2 * node + 1]) % P;
    return sum;
}

static void add_at(int p, long long value) {
    int leaf = size + p, node = 1;
    for (int shift = depth - 1; shift >= 0; shift--) {
        total[node] = (total[node] + value) % P;
        push(node);
        node = leaf >> shift;
    }
    total[leaf] = (total[leaf] + value) % P;
}

static int by_end(const void* a, const void* b) {
    int x = ((const int*)a)[1], y = ((const int*)b)[1];
    return (x > y) - (x < y);
}

static int lower_at(const int* a, int m, int value) {
    int low = 0, high = m;
    while (low < high) {
        int mid = (low + high) / 2;
        if (a[mid] < value) low = mid + 1;
        else high = mid;
    }
    return low;
}

/* requests holds l, r of each request in turn. Returns the sum of the yields, modulo 998244353. */
int total_over_lists(int* requests, int n) {
    qsort(requests, n, 2 * sizeof(int), by_end);
    int* ends = (int*)malloc(n * sizeof(int));
    int m = 0;
    for (int i = 0; i < n; i++)
        if (m == 0 || ends[m - 1] != requests[2 * i + 1]) ends[m++] = requests[2 * i + 1];
    while (size < m + 1) {
        size *= 2;
        depth++;
    }
    total = (long long*)calloc(2 * size, sizeof(long long));
    lazy = (long long*)malloc(2 * size * sizeof(long long));
    for (int i = 0; i < 2 * size; i++) lazy[i] = 1;
    for (int node = size; node; node /= 2) total[node] = 1;
    long long answer = 0;
    for (int i = 0; i < n; i++) {
        long long taken = take_and_halve(lower_at(ends, m, requests[2 * i]));
        answer = (answer + taken) % P;
        add_at(lower_at(ends, m, requests[2 * i + 1]) + 1, taken * H % P);
    }
    for (int i = 1; i < n; i++) answer = answer * 2 % P;
    free(ends);
    free(total);
    free(lazy);
    return (int)answer;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* requests = (int*)malloc(2 * n * sizeof(int));
    for (int i = 0; i < 2 * n; i++) scanf("%d", &requests[i]);
    printf("%d\n", total_over_lists(requests, n));
    free(requests);
    return 0;
}
