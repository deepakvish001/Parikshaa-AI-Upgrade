#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long key;
    int id;
} Item;

static void push(Item* heap, int* size, long long key, int id) {
    int i = (*size)++;
    while (i > 0 && heap[(i - 1) / 2].key > key) {
        heap[i] = heap[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    heap[i].key = key;
    heap[i].id = id;
}

static void pop(Item* heap, int* size) {
    Item last = heap[--(*size)];
    int i = 0;
    while (2 * i + 1 < *size) {
        int c = 2 * i + 1;
        if (c + 1 < *size && heap[c + 1].key < heap[c].key) c++;
        if (heap[c].key >= last.key) break;
        heap[i] = heap[c];
        i = c;
    }
    heap[i] = last;
}

/* Arrays are 0-indexed by day. Returns the smallest total cost. */
long long dam_cost(int n, long long s, const int* r, const int* d, const int* c, const int* p, const int* q) {
    int room = 2 * n + 2;
    Item* low = (Item*)malloc(room * sizeof(Item));
    Item* high = (Item*)malloc(room * sizeof(Item));
    long long* slope = (long long*)malloc(room * sizeof(long long));
    long long* length = (long long*)malloc(room * sizeof(long long));
    int size_low = 0, size_high = 0, pieces = 0;
    long long right = s, value = 0, total = 0;
    for (int i = 0; i < n; i++) {
        right += r[i];
        value += (long long)q[i] * d[i];
        /* a piece cut from one end is left in the other heap with length 0 */
        while (size_low && (length[low[0].id] == 0 || slope[low[0].id] <= -p[i])) {
            total -= length[low[0].id];
            length[low[0].id] = 0;
            pop(low, &size_low);
        }
        if (d[i] > 0) {
            slope[pieces] = q[i];
            length[pieces] = d[i];
            push(low, &size_low, q[i], pieces);
            push(high, &size_high, -(long long)q[i], pieces);
            pieces++;
        }
        total += d[i];
        if (total < right) {
            slope[pieces] = -p[i];
            length[pieces] = right - total;
            push(low, &size_low, -(long long)p[i], pieces);
            push(high, &size_high, p[i], pieces);
            pieces++;
        } else {
            long long extra = total - right;
            while (extra > 0) {
                int j = low[0].id;
                long long cut = extra < length[j] ? extra : length[j];
                length[j] -= cut;
                extra -= cut;
                if (length[j] == 0) pop(low, &size_low);
            }
        }
        while (right > c[i]) {
            int j = high[0].id;
            long long cut = right - c[i] < length[j] ? right - c[i] : length[j];
            value -= slope[j] * cut;
            length[j] -= cut;
            right -= cut;
            if (length[j] == 0) pop(high, &size_high);
        }
        total = right;
    }
    for (int j = 0; j < pieces; j++)
        if (slope[j] > 0) value -= slope[j] * length[j];
    free(low);
    free(high);
    free(slope);
    free(length);
    return value;
}

int main(void) {
    int n;
    long long s;
    if (scanf("%d %lld", &n, &s) != 2) return 0;
    int* all = (int*)malloc(5 * n * sizeof(int));
    for (int i = 0; i < 5 * n; i++) scanf("%d", &all[i]);
    printf("%lld\n", dam_cost(n, s, all, all + n, all + 2 * n, all + 3 * n, all + 4 * n));
    free(all);
    return 0;
}
