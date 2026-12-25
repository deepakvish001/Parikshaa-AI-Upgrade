#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}

/* Place of value in the sorted array. */
static int place_of(const int* sorted, int n, int value) {
    int low = 0, high = n;
    while (low < high) {
        int mid = (low + high) / 2;
        if (sorted[mid] < value) low = mid + 1;
        else high = mid;
    }
    return low;
}

/* Returns the number of changes of the top spot and stores the final top song. */
int top_changes(int n, const int* song, int* final_top) {
    int* sorted = (int*)malloc(n * sizeof(int));
    int* plays = (int*)calloc(n, sizeof(int));
    memcpy(sorted, song, n * sizeof(int));
    qsort(sorted, n, sizeof(int), by_value);
    int top = song[0];
    int top_place = place_of(sorted, n, top);
    int changes = 0;
    for (int i = 0; i < n; i++) {
        int at = place_of(sorted, n, song[i]);
        plays[at]++;
        if (plays[at] > plays[top_place]) {
            top = song[i];
            top_place = at;
            changes++;
        }
    }
    free(sorted);
    free(plays);
    *final_top = top;
    return changes;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* song = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &song[i]);
    int top;
    int changes = top_changes(n, song, &top);
    printf("%d %d\n", changes, top);
    free(song);
    return 0;
}
