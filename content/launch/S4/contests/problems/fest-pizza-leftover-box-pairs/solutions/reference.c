#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int common(int a, int b) {
    while (b != 0) {
        int t = a % b;
        a = b;
        b = t;
    }
    return a;
}

static int by_key(const void* x, const void* y) {
    const long long* a = (const long long*)x;
    const long long* b = (const long long*)y;
    if (a[0] != b[0]) return a[0] < b[0] ? -1 : 1;
    return (a[1] > b[1]) - (a[1] < b[1]);
}

/* Box i holds p[i] of q[i] slices. Returns the number of pairs that make one pizza. */
long long whole_pairs(int n, const int* p, const int* q) {
    long long (*key)[2] = malloc(n * sizeof(*key));
    for (int i = 0; i < n; i++) {
        int g = common(p[i], q[i]);
        key[i][0] = q[i] / g;
        key[i][1] = p[i] / g;
    }
    qsort(key, n, sizeof(*key), by_key);
    long long total = 0;
    for (int i = 0; i < n; i++) {
        long long want[2] = {key[i][0], key[i][0] - key[i][1]};
        /* boxes before place i in sorted order that equal the partner */
        int low = 0, high = i;
        while (low < high) {
            int mid = (low + high) / 2;
            if (by_key(key[mid], want) < 0) low = mid + 1;
            else high = mid;
        }
        int first = low;
        high = i;
        while (low < high) {
            int mid = (low + high) / 2;
            if (by_key(key[mid], want) <= 0) low = mid + 1;
            else high = mid;
        }
        total += low - first;
    }
    free(key);
    return total;
}

static int slices[70005], cuts[70005];

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d %d", &slices[i], &cuts[i]);
    printf("%lld\n", whole_pairs(n, slices, cuts));
    return 0;
}
