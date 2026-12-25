#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* c has the n customer numbers in register order. Write the answer for (x[k], y[k]) into answers[k]. */
typedef struct {
    long long key;
    int at;
} Ask;

static int by_key(const void* a, const void* b) {
    long long x = ((const Ask*)a)->key, y = ((const Ask*)b)->key;
    return (x > y) - (x < y);
}

static int below(const int* a, int size, int value) {
    int lo = 0, hi = size;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (a[mid] < value) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}
void count_before(int n, const int* c, int q, const int* x, const int* y, long long* answers) {
    int* start = calloc(n + 2, sizeof(int));
    int* lines = malloc(n * sizeof(int));
    int* filled = calloc(n + 2, sizeof(int));
    for (int i = 0; i < n; i++) start[c[i] + 1]++;
    for (int v = 1; v <= n + 1; v++) start[v] += start[v - 1];
    for (int i = 0; i < n; i++) lines[start[c[i]] + filled[c[i]]++] = i;
    Ask* asks = malloc(q * sizeof(Ask));
    for (int k = 0; k < q; k++) {
        asks[k].key = (long long)x[k] * (n + 1) + y[k];
        asks[k].at = k;
    }
    qsort(asks, q, sizeof(Ask), by_key);
    long long total = 0;
    for (int s = 0; s < q; s++) {
        int k = asks[s].at;
        if (s == 0 || asks[s].key != asks[s - 1].key) {
            const int* first = lines + start[x[k]];
            const int* second = lines + start[y[k]];
            int a = start[x[k] + 1] - start[x[k]];
            int b = start[y[k] + 1] - start[y[k]];
            total = 0;
            if (a <= b) {
                for (int i = 0; i < a; i++) total += b - below(second, b, first[i] + 1);
            } else {
                for (int j = 0; j < b; j++) total += below(first, a, second[j]);
            }
        }
        answers[k] = total;
    }
    free(start);
    free(lines);
    free(filled);
    free(asks);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* c = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &c[i]);
    int* x = malloc(q * sizeof(int));
    int* y = malloc(q * sizeof(int));
    for (int k = 0; k < q; k++) scanf("%d %d", &x[k], &y[k]);
    long long* answers = malloc(q * sizeof(long long));
    count_before(n, c, q, x, y, answers);
    for (int k = 0; k < q; k++) printf("%lld\n", answers[k]);
    free(c);
    free(x);
    free(y);
    free(answers);
    return 0;
}
