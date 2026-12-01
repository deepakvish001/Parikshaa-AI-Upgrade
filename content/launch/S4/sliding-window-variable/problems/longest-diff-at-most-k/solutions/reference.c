#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int *t = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%d", &t[i]);
    /* 2 monotonic deques of positions, kept in arrays: maxd[mh..mt) and mind[nh..nt). */
    int *maxd = malloc(sizeof(int) * (size_t)n), *mind = malloc(sizeof(int) * (size_t)n);
    int mh = 0, mt = 0, nh = 0, nt = 0;
    int best = 0, left = 0;
    for (int right = 0; right < n; right++) {
        int v = t[right];
        while (mt > mh && t[maxd[mt - 1]] <= v) mt--;
        maxd[mt++] = right;
        while (nt > nh && t[mind[nt - 1]] >= v) nt--;
        mind[nt++] = right;
        while (t[maxd[mh]] - t[mind[nh]] > k) {
            left++;
            if (maxd[mh] < left) mh++;
            if (mind[nh] < left) nh++;
        }
        if (right - left + 1 > best) best = right - left + 1;
    }
    printf("%d\n", best);
    free(t);
    free(maxd);
    free(mind);
    return 0;
}
