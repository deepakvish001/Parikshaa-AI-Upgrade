#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int tree[100002];

static void add_at(int at, int size) {
    for (at++; at <= size; at += at & -at) tree[at]++;
}

static int up_to(int at) {
    int total = 0;
    for (at++; at > 0; at -= at & -at) total += tree[at];
    return total;
}

static int by_key(const void* a, const void* b) {
    long long p = *(const long long*)a, q = *(const long long*)b;
    return (p > q) - (p < q);
}

/* x[i] is the start position, v[i] the speed, length the track length. Returns the second, or -1. */
long long kth_beep(int n, int length, long long k, const int* x, const int* v) {
    int slow = v[0], fast = v[0];
    for (int i = 0; i < n; i++) {
        if (v[i] < slow) slow = v[i];
        if (v[i] > fast) fast = v[i];
    }
    if (slow == fast) return -1;
    long long* keys = (long long*)malloc(sizeof(long long) * n);
    for (int i = 0; i < n; i++) keys[i] = (long long)(v[i] - slow) * 1000000 + x[i];
    qsort(keys, n, sizeof(long long), by_key);
    long long fixed = 0;
    for (int j = 0; j < n; j++) {
        int place = (int)(keys[j] % 1000000);
        fixed += j - up_to(place);
        add_at(place, length);
    }
    long long low = 0, high = k * length / (fast - slow) + 1;
    while (high - low > 1) {
        long long mid = (low + high) / 2;
        memset(tree, 0, sizeof(int) * (length + 1));
        long long total = fixed, laps = 0;
        for (int j = 0; j < n; j++) {
            long long place = keys[j] % 1000000 + keys[j] / 1000000 * mid;
            long long q = place / length;
            int r = (int)(place % length);
            total += j * q - laps - (j - up_to(r));
            add_at(r, length);
            laps += q;
        }
        if (total >= k) high = mid;
        else low = mid;
    }
    free(keys);
    return high;
}

int main(void) {
    int n, length;
    long long k;
    if (scanf("%d %d %lld", &n, &length, &k) != 3) return 0;
    int* x = (int*)malloc(sizeof(int) * n);
    int* v = (int*)malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) scanf("%d", &x[i]);
    for (int i = 0; i < n; i++) scanf("%d", &v[i]);
    printf("%lld\n", kth_beep(n, length, k, x, v));
    return 0;
}
