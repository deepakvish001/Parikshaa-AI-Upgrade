#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* x, const void* y) {
    long long a = *(const long long*)x, b = *(const long long*)y;
    return a < b ? -1 : a > b;
}
static int pairs_without(const long long* items, int size, long long S, int skip) {
    int low = 0, high = size - 1, made = 0;
    while (1) {
        if (low == skip) low++;
        if (high == skip) high--;
        if (low >= high) return made;
        if (items[low] + items[high] <= S) {
            made++;
            low++;
        }
        high--;
    }
}
int min_threads(int n, int S, const int* p, const int* w) {
    int* head = (int*)calloc(n + 1, sizeof(int));
    int* next = (int*)calloc(n + 1, sizeof(int));
    long long* value = (long long*)calloc(n + 1, sizeof(long long));
    long long* items = (long long*)calloc(n + 1, sizeof(long long));
    int threads = 0;
    for (int v = n; v >= 1; v--) {
        int size = 0;
        for (int c = head[v]; c != 0; c = next[c]) items[size++] = value[c];
        qsort(items, size, sizeof(long long), by_value);
        int most = pairs_without(items, size, S, -1);
        long long up = 0;
        if (v > 1 && size && pairs_without(items, size, S, size - 1) == most) {
            int low = 0, high = size - 1;
            while (low < high) {
                int mid = (low + high) / 2;
                if (pairs_without(items, size, S, mid) == most) high = mid;
                else low = mid + 1;
            }
            up = items[low];
            threads += size - 1 - most;
        } else {
            threads += size - most;
        }
        if (v > 1) {
            long long length = up + w[v];
            if (length > S) {
                threads++;
                length = w[v];
            }
            value[v] = length;
            next[v] = head[p[v]];
            head[p[v]] = v;
        }
    }
    free(head); free(next); free(value); free(items);
    return threads;
}

int main(void) {
    int n, S;
    if (scanf("%d %d", &n, &S) != 2) return 0;
    int* p = (int*)calloc(n + 1, sizeof(int));
    int* w = (int*)calloc(n + 1, sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d %d", &p[i], &w[i]);
    printf("%d\n", min_threads(n, S, p, w));
    free(p); free(w);
    return 0;
}
