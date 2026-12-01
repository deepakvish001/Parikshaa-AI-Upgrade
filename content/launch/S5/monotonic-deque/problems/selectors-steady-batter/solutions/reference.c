#include <stdio.h>
#include <stdlib.h>

/* mins[j] = the lowest score in matches j .. j + k - 1 (0-based). Returns how many windows there are.
   The deque is an int array with head and tail: indices whose scores rise from front to back. */
int window_mins(const int *s, int n, int k, int *mins) {
    int *dq = (int *)malloc(sizeof(int) * n);
    int head = 0, tail = 0, m = 0;
    for (int i = 0; i < n; i++) {
        while (tail > head && s[dq[tail - 1]] >= s[i]) tail--; /* never the lowest again */
        dq[tail++] = i;
        if (dq[head] <= i - k) head++; /* the front match has left the window */
        if (i >= k - 1) mins[m++] = s[dq[head]];
    }
    free(dq);
    return m;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int *s = (int *)malloc(sizeof(int) * n);
    int *mins = (int *)malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) scanf("%d", &s[i]);
    int m = window_mins(s, n, k, mins);
    int best = -1, start = 0;
    for (int j = 0; j < m; j++) {
        if (mins[j] > best) { /* strict: on a tie the earlier stretch stays */
            best = mins[j];
            start = j;
        }
    }
    printf("%d %d\n", best, start + 1);
    free(s);
    free(mins);
    return 0;
}
