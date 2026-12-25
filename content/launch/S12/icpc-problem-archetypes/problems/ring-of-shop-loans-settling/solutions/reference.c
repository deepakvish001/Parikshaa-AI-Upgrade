#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* x, const void* y) {
    long long a = *(const long long*)x, b = *(const long long*)y;
    return a < b ? -1 : a > b;
}

static int rank_of(const long long* sorted, int n, long long v) {
    int low = 0, high = n;
    while (low < high) {
        int mid = (low + high) / 2;
        if (sorted[mid] < v) low = mid + 1;
        else high = mid;
    }
    return low + 1;
}

/* a has the n balances. Returns the number of moves (or -1); it can pass 64 bits. */
__int128 count_moves(int n, const long long* a) {
    long long total = 0;
    int all_zero = 1;
    for (int i = 0; i < n; i++) {
        total += a[i];
        if (a[i] != 0) all_zero = 0;
    }
    if (total <= 0) return all_zero ? 0 : -1;
    long long* prefix = (long long*)malloc(n * sizeof(long long));
    long long* values = (long long*)malloc(n * sizeof(long long));
    long long* q = (long long*)malloc(n * sizeof(long long));
    long long* r = (long long*)malloc(n * sizeof(long long));
    int* tree = (int*)calloc(n + 1, sizeof(int));
    long long running = 0;
    for (int i = 0; i < n; i++) {
        running += a[i];
        prefix[i] = values[i] = running;
        r[i] = ((running % total) + total) % total;
        q[i] = (running - r[i]) / total;
    }
    qsort(q, n, sizeof(long long), by_value);
    qsort(r, n, sizeof(long long), by_value);
    qsort(values, n, sizeof(long long), by_value);
    __int128 moves = 0, before = 0;
    for (int k = 0; k < n; k++) {
        moves += (__int128)q[k] * k - before;
        before += q[k];
    }
    for (int i = 0; i < n; i++) {
        int rank = rank_of(r, n, ((values[i] % total) + total) % total);
        for (int j = rank - 1; j > 0; j &= j - 1) moves += tree[j];
        for (int j = rank; j <= n; j += j & -j) tree[j]++;
    }
    for (int i = 0; i <= n; i++) tree[i] = 0;
    for (int i = 0; i < n; i++) {
        int rank = rank_of(values, n, prefix[i]);
        for (int j = rank - 1; j > 0; j &= j - 1) moves -= tree[j];
        for (int j = rank; j <= n; j += j & -j) tree[j]++;
    }
    free(prefix);
    free(values);
    free(q);
    free(r);
    free(tree);
    return moves;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* a = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    __int128 moves = count_moves(n, a);
    if (moves < 0) {
        printf("-1\n");
    } else {
        char digits[50];
        int length = 0;
        do {
            digits[length++] = (char)('0' + (int)(moves % 10));
            moves /= 10;
        } while (moves > 0);
        while (length > 0) putchar(digits[--length]);
        putchar('\n');
    }
    free(a);
    return 0;
}
