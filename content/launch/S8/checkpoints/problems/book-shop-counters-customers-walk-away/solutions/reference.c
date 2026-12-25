#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* arrive[i] and need[i] are customer i. Returns the number billed and writes the minute the last bill ends. */
int billing(int n, int k, long long p, const long long* arrive, const int* need, long long* last_end) {
    long long* heap = (long long*)calloc(k, sizeof(long long));
    int served = 0;
    long long last = 0;
    for (int i = 0; i < n; i++) {
        long long start = arrive[i] > heap[0] ? arrive[i] : heap[0];
        if (start - arrive[i] > p) continue;
        long long value = start + need[i];
        served++;
        if (value > last) last = value;
        int at = 0;
        while (2 * at + 1 < k) {
            int child = 2 * at + 1;
            if (child + 1 < k && heap[child + 1] < heap[child]) child++;
            if (heap[child] >= value) break;
            heap[at] = heap[child];
            at = child;
        }
        heap[at] = value;
    }
    free(heap);
    *last_end = last;
    return served;
}

int main(void) {
    int n, k;
    long long p;
    if (scanf("%d %d %lld", &n, &k, &p) != 3) return 0;
    long long* arrive = (long long*)malloc(n * sizeof(long long));
    int* need = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%lld %d", &arrive[i], &need[i]);
    long long last;
    int served = billing(n, k, p, arrive, need, &last);
    printf("%d %lld\n", served, last);
    free(arrive);
    free(need);
    return 0;
}
