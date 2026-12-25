#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int below(const int* list, int size, int value) {
    int lo = 0, hi = size;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (list[mid] < value) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

/* c[i] is the design at place i + 1, question k is (a[k], b[k]). Write one count a question. */
void close_pairs(int n, int d, const int* c, int q, const int* a, const int* b, long long* answer) {
    static int start[100005], fill[100005], list[60005];
    static long long keys[1 << 17], values[1 << 17];
    for (int i = 0; i < n; i++) start[c[i] + 1]++;
    for (int x = 1; x <= 100001; x++) start[x] += start[x - 1];
    for (int i = 0; i < n; i++) list[start[c[i]] + fill[c[i]]++] = i + 1;
    for (int k = 0; k < q; k++) {
        int low = a[k] < b[k] ? a[k] : b[k];
        int high = a[k] + b[k] - low;
        long long key = low * 1000000LL + high;
        unsigned at = (unsigned)((unsigned long long)key * 11400714819323198485ULL >> 47);
        while (keys[at] != 0 && keys[at] != key) at = (at + 1) & ((1 << 17) - 1);
        if (keys[at] == 0) {
            int small = low, big = high;
            if (fill[small] > fill[big]) {
                small = high;
                big = low;
            }
            long long total = 0;
            for (int j = 0; j < fill[small]; j++) {
                int p = list[start[small] + j];
                total += below(list + start[big], fill[big], p + d + 1) - below(list + start[big], fill[big], p - d);
            }
            keys[at] = key;
            values[at] = total;
        }
        answer[k] = values[at];
    }
}

int main(void) {
    static int c[60005], a[30005], b[30005];
    static long long answer[30005];
    int n, q, d;
    if (scanf("%d %d %d", &n, &q, &d) != 3) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &c[i]);
    for (int k = 0; k < q; k++) scanf("%d %d", &a[k], &b[k]);
    close_pairs(n, d, c, q, a, b, answer);
    for (int k = 0; k < q; k++) printf("%lld\n", answer[k]);
    return 0;
}
