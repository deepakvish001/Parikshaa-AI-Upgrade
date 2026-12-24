#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* The largest number of planks in a rail. */
int longest_run(int n, int d, const int* len) {
    int* ends = (int*)malloc(n * sizeof(int));
    int size = 0;
    for (int i = 0; i < n; i++) {
        int x = len[i], lo = 0, hi = size;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (ends[mid] <= x - d) lo = mid + 1;
            else hi = mid;
        }
        if (lo == size) ends[size++] = x;
        else if (x < ends[lo]) ends[lo] = x;
    }
    free(ends);
    return size;
}

int main(void) {
    int n, d;
    static int len[100005];
    if (scanf("%d %d", &n, &d) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &len[i]);
    printf("%d\n", longest_run(n, d, len));
    return 0;
}
