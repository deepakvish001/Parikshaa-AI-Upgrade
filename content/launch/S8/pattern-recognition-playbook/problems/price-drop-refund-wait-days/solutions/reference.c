#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes into wait the wait of every day, 0 if no refund ever comes. */
void refund_wait(int n, const int* price, int c, int* wait) {
    int* heap = (int*)malloc(n * sizeof(int)); /* days, highest price on top */
    int size = 0;
    for (int i = 0; i < n; i++) wait[i] = 0;
    for (int day = 0; day < n; day++) {
        long long need = (long long)price[day] + c;
        while (size > 0 && price[heap[0]] >= need) {
            wait[heap[0]] = day - heap[0];
            int last = heap[--size];
            int at = 0;
            while (2 * at + 1 < size) {
                int child = 2 * at + 1;
                if (child + 1 < size && price[heap[child + 1]] > price[heap[child]]) child++;
                if (price[heap[child]] <= price[last]) break;
                heap[at] = heap[child];
                at = child;
            }
            heap[at] = last;
        }
        int at = size++;
        while (at > 0 && price[heap[(at - 1) / 2]] < price[day]) {
            heap[at] = heap[(at - 1) / 2];
            at = (at - 1) / 2;
        }
        heap[at] = day;
    }
    free(heap);
}

int main(void) {
    int n, c;
    if (scanf("%d %d", &n, &c) != 2) return 0;
    int* price = (int*)malloc(n * sizeof(int));
    int* wait = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &price[i]);
    refund_wait(n, price, c, wait);
    for (int i = 0; i < n; i++) printf("%d%c", wait[i], i + 1 < n ? ' ' : '\n');
    free(price);
    free(wait);
    return 0;
}
