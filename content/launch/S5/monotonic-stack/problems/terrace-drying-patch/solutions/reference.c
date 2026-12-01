#include <stdio.h>
#include <stdlib.h>

/* Largest rectangle under bars of width 1, with st as the stack of indices (heights rise
   from bottom to top). j == m is a bar of height 0 that pops everything. */
long long largest_in_histogram(const int *height, int m, int *st) {
    int top = -1;
    long long best = 0;
    for (int j = 0; j <= m; j++) {
        int cur = (j < m) ? height[j] : 0;
        while (top >= 0 && height[st[top]] >= cur) {
            int b = st[top--];
            int left = top >= 0 ? st[top] : -1;
            long long area = (long long)height[b] * (j - left - 1);
            if (area > best) best = area;
        }
        st[++top] = j;
    }
    return best;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int *height = calloc(m, sizeof(int)); /* unbroken run of free tiles in each column */
    int *st = malloc((m + 1) * sizeof(int));
    char *row = malloc(m + 2);
    long long best = 0;
    for (int r = 0; r < n; r++) {
        scanf("%s", row);
        for (int c = 0; c < m; c++) height[c] = (row[c] == '.') ? height[c] + 1 : 0;
        long long here = largest_in_histogram(height, m, st);
        if (here > best) best = here;
    }
    printf("%lld\n", best);
    free(height);
    free(st);
    free(row);
    return 0;
}
