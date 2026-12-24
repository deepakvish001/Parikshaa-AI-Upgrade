#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_deadline(const void* a, const void* b) {
    long long x = ((const long long*)a)[1], y = ((const long long*)b)[1];
    return (x > y) - (x < y);
}

/* each row is t, d, b */
int most_walk_ins(long long (*patients)[3], int n) {
    qsort(patients, n, sizeof(patients[0]), by_deadline);
    long long* heap = (long long*)malloc(n * sizeof(long long));
    int size = 0;
    long long used = 0;
    for (int i = 0; i < n; i++) {
        long long t = patients[i][0], d = patients[i][1];
        used += t;
        if (patients[i][2] == 0) {
            int at = size++;
            while (at > 0 && heap[(at - 1) / 2] < t) {
                heap[at] = heap[(at - 1) / 2];
                at = (at - 1) / 2;
            }
            heap[at] = t;
        }
        while (used > d && size > 0) {
            used -= heap[0];
            long long last = heap[--size];
            int at = 0;
            while (2 * at + 1 < size) {
                int c = 2 * at + 1;
                if (c + 1 < size && heap[c + 1] > heap[c]) c++;
                if (heap[c] <= last) break;
                heap[at] = heap[c];
                at = c;
            }
            if (size > 0) heap[at] = last;
        }
        if (used > d) {
            free(heap);
            return -1;
        }
    }
    free(heap);
    return size;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long (*patients)[3] = malloc(n * sizeof(*patients));
    for (int i = 0; i < n; i++) scanf("%lld %lld %lld", &patients[i][0], &patients[i][1], &patients[i][2]);
    printf("%d\n", most_walk_ins(patients, n));
    free(patients);
    return 0;
}
