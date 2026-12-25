#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static void sift_down(int* heap, int size, int i) {
    while (1) {
        int low = i, left = 2 * i + 1, right = left + 1;
        if (left < size && heap[left] < heap[low]) low = left;
        if (right < size && heap[right] < heap[low]) low = right;
        if (low == i) return;
        int hold = heap[i];
        heap[i] = heap[low];
        heap[low] = hold;
        i = low;
    }
}

/* Writes the rating after each of the n matches into out. */
void best_totals(int n, const int* scores, int k, long long* out) {
    int* heap = (int*)malloc(k * sizeof(int));
    int size = 0;
    long long total = 0;
    for (int m = 0; m < n; m++) {
        int score = scores[m];
        if (size < k) {
            int i = size++;
            while (i > 0 && heap[(i - 1) / 2] > score) {
                heap[i] = heap[(i - 1) / 2];
                i = (i - 1) / 2;
            }
            heap[i] = score;
            total += score;
        } else if (score > heap[0]) {
            total += score - heap[0];
            heap[0] = score;
            sift_down(heap, size, 0);
        }
        out[m] = total;
    }
    free(heap);
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* scores = (int*)malloc(n * sizeof(int));
    long long* out = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%d", &scores[i]);
    best_totals(n, scores, k, out);
    for (int i = 0; i < n; i++) printf("%lld ", out[i]);
    printf("\n");
    return 0;
}
