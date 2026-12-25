#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* w holds n weights. Writes the size of the block and its start (counted from 1). */
void longest_load(int n, long long c, int h, const int* w, int* size, int* start) {
    int* head = (int*)malloc(n * sizeof(int));
    int first = 0, end = 0, left = 0;
    long long total = 0;
    *size = 0;
    *start = 0;
    for (int right = 0; right < n; right++) {
        total += w[right];
        if (w[right] <= h) {
            while (end > first && w[head[end - 1]] <= w[right]) end--;
            head[end++] = right;
        }
        while (left <= right && total - (end > first ? w[head[first]] : 0) > c) {
            if (end > first && head[first] == left) first++;
            total -= w[left];
            left++;
        }
        if (right - left + 1 > *size) {
            *size = right - left + 1;
            *start = left + 1;
        }
    }
    free(head);
}

int main(void) {
    int n, h;
    long long c;
    if (scanf("%d %lld %d", &n, &c, &h) != 3) return 0;
    int* w = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &w[i]);
    int size, start;
    longest_load(n, c, h, w, &size, &start);
    printf("%d %d\n", size, start);
    free(w);
    return 0;
}
