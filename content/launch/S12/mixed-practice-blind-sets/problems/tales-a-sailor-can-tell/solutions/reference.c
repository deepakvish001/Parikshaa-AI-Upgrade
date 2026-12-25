#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int compare_marks(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}

static int lower_mark(const long long* marks, int size, long long key) {
    int lo = 0, hi = size;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (marks[mid] < key) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

/* Return the number of different believed tales modulo 1000000007. */
long long count_tales(int d, int n, const int* p) {
    long long mod = 1000000007;
    long long* marks = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) marks[i] = p[i];
    qsort(marks, n, sizeof(long long), compare_marks);
    int size = 0;
    for (int i = 0; i < n; i++)
        if (size == 0 || marks[size - 1] != marks[i]) marks[size++] = marks[i];
    long long* tree = (long long*)calloc(size + 1, sizeof(long long));
    long long* ending = (long long*)calloc(size, sizeof(long long));
    long long total = 0;
    for (int k = 0; k < n; k++) {
        long long x = p[k];
        int at = lower_mark(marks, size, x);
        long long near = 1;
        for (int i = lower_mark(marks, size, x + d + 1); i > 0; i &= i - 1) near += tree[i];
        for (int i = lower_mark(marks, size, x - d); i > 0; i &= i - 1) near -= tree[i];
        near = (near % mod + mod) % mod;
        long long change = near - ending[at];
        ending[at] = near;
        total = ((total + change) % mod + mod) % mod;
        for (int i = at + 1; i <= size; i += i & -i) tree[i] = (tree[i] + change) % mod;
    }
    free(marks); free(tree); free(ending);
    return total;
}

int main(void) {
    int n, d;
    if (scanf("%d %d", &n, &d) != 2) return 0;
    int* p = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &p[i]);
    printf("%lld\n", count_tales(d, n, p));
    free(p);
    return 0;
}
