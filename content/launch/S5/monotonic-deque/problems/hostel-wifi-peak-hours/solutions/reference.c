#include <stdio.h>
#include <stdlib.h>

/* peaks[j] = the peak hour (0-based index) of hours j .. j + k - 1: the highest usage, the earliest on ties.
   Returns the number of windows. The deque is an int array with head and tail; usage never rises from
   front to back, and an older equal hour stays in front. */
int window_peaks(const int *u, int n, int k, int *peaks) {
    int *dq = (int *)malloc(sizeof(int) * n);
    int head = 0, tail = 0, m = 0;
    for (int i = 0; i < n; i++) {
        while (tail > head && u[dq[tail - 1]] < u[i]) tail--; /* strictly lower: never a peak again */
        dq[tail++] = i;
        if (dq[head] <= i - k) head++; /* the front hour has left the window */
        if (i >= k - 1) peaks[m++] = dq[head];
    }
    free(dq);
    return m;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int *u = (int *)malloc(sizeof(int) * n);
    int *peaks = (int *)malloc(sizeof(int) * n);
    int *hours = (int *)malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) scanf("%d", &u[i]);
    int m = window_peaks(u, n, k, peaks);
    int c = 0;
    for (int j = 0; j < m; j++) {
        /* The peak index never goes back, so equal hours come one after another. */
        if (c == 0 || hours[c - 1] != peaks[j] + 1) hours[c++] = peaks[j] + 1;
    }
    printf("%d\n", c);
    for (int j = 0; j < c; j++) printf(j ? " %d" : "%d", hours[j]);
    printf("\n");
    free(u);
    free(peaks);
    free(hours);
    return 0;
}
