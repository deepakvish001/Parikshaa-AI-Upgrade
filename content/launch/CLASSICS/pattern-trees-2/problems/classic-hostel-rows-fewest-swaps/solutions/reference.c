#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int value; int place; } Seat;
static int by_value(const void* a, const void* b) { return ((const Seat*)a)->value - ((const Seat*)b)->value; }
/* roll[i], left[i] and right[i] belong to student i; 0 means no junior. Returns the fewest swaps. */
int fewest_swaps(int n, const int* roll, const int* left, const int* right) {
    int* queue = (int*)malloc(n * sizeof(int));
    Seat* order = (Seat*)malloc(n * sizeof(Seat));
    char* seen = (char*)malloc(n);
    int swaps = 0, from = 0, to = 1;
    queue[0] = 1;
    while (from < to) {
        int k = to - from;
        for (int i = 0; i < k; i++) {
            order[i].value = roll[queue[from + i]];
            order[i].place = i;
            seen[i] = 0;
        }
        qsort(order, k, sizeof(Seat), by_value);
        for (int start = 0; start < k; start++) {
            if (seen[start]) continue;
            int at = start, length = 0;
            while (!seen[at]) {
                seen[at] = 1;
                at = order[at].place;
                length++;
            }
            swaps += length - 1;
        }
        int end = to;
        for (; from < end; from++) {
            int v = queue[from];
            if (left[v]) queue[to++] = left[v];
            if (right[v]) queue[to++] = right[v];
        }
    }
    free(queue);
    free(order);
    free(seen);
    return swaps;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* roll = (int*)calloc(n + 1, sizeof(int));
    int* left = (int*)calloc(n + 1, sizeof(int));
    int* right = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &roll[i]);
    for (int i = 1; i <= n; i++) scanf("%d %d", &left[i], &right[i]);
    printf("%d\n", fewest_swaps(n, roll, left, right));
    free(roll);
    free(left);
    free(right);
    return 0;
}
