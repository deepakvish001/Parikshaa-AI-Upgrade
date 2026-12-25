#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long heap[60001];
static int heap_size = 0;
static void push(long long v) {
    int i = ++heap_size;
    while (i > 1 && heap[i >> 1] < v) { heap[i] = heap[i >> 1]; i >>= 1; }
    heap[i] = v;
}
static long long pop(void) {
    long long top = heap[1], v = heap[heap_size--];
    int i = 1;
    while (2 * i <= heap_size) {
        int c = 2 * i;
        if (c < heap_size && heap[c + 1] > heap[c]) c++;
        if (heap[c] <= v) break;
        heap[i] = heap[c];
        i = c;
    }
    heap[i] = v;
    return top;
}
/* weight[i] and dest[i] belong to the parcel of station i, i = 1..n. Writes the two answers. */
void brake_van_load(int n, long long cap, const int* weight, const int* dest, int* arrived, long long* total) {
    static long long far[120001];
    long long load = 0;
    *arrived = 0;
    *total = 0;
    for (int i = 1; i <= n; i++) {
        load -= far[i];
        push(((long long)dest[i] << 17) | i);
        far[dest[i]] += weight[i];
        load += weight[i];
        (*arrived)++;
        *total += weight[i];
        while (load > cap) {
            int j = (int)(pop() & 131071);
            load -= weight[j];
            far[dest[j]] -= weight[j];
            (*arrived)--;
            *total -= weight[j];
        }
    }
}

int main(void) {
    int n;
    long long cap;
    if (scanf("%d %lld", &n, &cap) != 2) return 0;
    int* weight = (int*)calloc(n + 1, sizeof(int));
    int* dest = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d %d", &weight[i], &dest[i]);
    int arrived;
    long long total;
    brake_van_load(n, cap, weight, dest, &arrived, &total);
    printf("%d %lld\n", arrived, total);
    free(weight);
    free(dest);
    return 0;
}
