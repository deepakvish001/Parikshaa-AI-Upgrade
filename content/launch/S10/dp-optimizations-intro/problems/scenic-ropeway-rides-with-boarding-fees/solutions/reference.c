#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Stations are 0-indexed. h[i] is the height and f[i] the fee. Returns the largest total score. */
long long scenic_score(int n, int k, const int* h, const int* f) {
    long long* best = (long long*)calloc(n, sizeof(long long));
    int* up = (int*)malloc(n * sizeof(int));
    int* down = (int*)malloc(n * sizeof(int));
    int uh = 0, ut = 0, dh = 0, dt = 0;
    for (int j = 1; j < n; j++) {
        int i = j - 1;
        while (ut > uh && best[up[ut - 1]] + h[up[ut - 1]] <= best[i] + h[i]) ut--;
        up[ut++] = i;
        while (dt > dh && best[down[dt - 1]] - h[down[dt - 1]] <= best[i] - h[i]) dt--;
        down[dt++] = i;
        if (up[uh] < j - k) uh++;
        if (down[dh] < j - k) dh++;
        long long a = best[up[uh]] + h[up[uh]] - h[j];
        long long b = best[down[dh]] - h[down[dh]] + h[j];
        best[j] = (a > b ? a : b) - f[j];
    }
    long long answer = best[n - 1];
    free(best);
    free(up);
    free(down);
    return answer;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* h = (int*)malloc(n * sizeof(int));
    int* f = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &h[i]);
    for (int i = 0; i < n; i++) scanf("%d", &f[i]);
    printf("%lld\n", scenic_score(n, k, h, f));
    free(h);
    free(f);
    return 0;
}
