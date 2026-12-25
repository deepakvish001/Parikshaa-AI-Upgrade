#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Junctions 1..n, junction 1 is on top, 0 means no junction. Return the largest width. */
long long widest_row(int n, const int* left, const int* right) {
    int* queue = (int*)malloc((n + 1) * sizeof(int));
    long long* slot = (long long*)calloc(n + 1, sizeof(long long));
    queue[0] = 1;
    int head = 0, tail = 1;
    long long best = 0;
    while (head < tail) {
        int end = tail;
        long long first = slot[queue[head]];
        long long width = slot[queue[end - 1]] - first + 1;
        if (width > best) best = width;
        while (head < end) {
            int x = queue[head++];
            long long p = slot[x] - first;
            if (left[x]) {
                slot[left[x]] = 2 * p;
                queue[tail++] = left[x];
            }
            if (right[x]) {
                slot[right[x]] = 2 * p + 1;
                queue[tail++] = right[x];
            }
        }
    }
    free(queue);
    free(slot);
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* left = (int*)calloc(n + 1, sizeof(int));
    int* right = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d %d", &left[i], &right[i]);
    printf("%lld\n", widest_row(n, left, right));
    return 0;
}
