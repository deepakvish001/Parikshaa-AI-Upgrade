#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static void heapPush(int* heap, int* size, int value) {
    int i = (*size)++;
    while (i > 0 && heap[(i - 1) / 2] > value) {
        heap[i] = heap[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    heap[i] = value;
}

static int heapPop(int* heap, int* size) {
    int top = heap[0], last = heap[--(*size)], i = 0;
    while (2 * i + 1 < *size) {
        int c = 2 * i + 1;
        if (c + 1 < *size && heap[c + 1] < heap[c]) c++;
        if (heap[c] >= last) break;
        heap[i] = heap[c];
        i = c;
    }
    if (*size > 0) heap[i] = last;
    return top;
}

/* Writes the bed of every arrival into result and returns how many there are. */
int assign_beds(int k, int q, const char* kinds, const int* ids, int* result) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
