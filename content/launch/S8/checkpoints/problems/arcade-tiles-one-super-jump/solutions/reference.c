#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the largest score from tile 1 to tile n with one super jump. */
long long best_score(int n, int k, const int* point) {
    const long long low = -1000000000000000000LL;
    long long* fr = (long long*)malloc(n * sizeof(long long));
    long long* used = (long long*)malloc(n * sizeof(long long));
    int* fq = (int*)malloc(n * sizeof(int));
    int* uq = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) fr[i] = used[i] = low;
    fr[0] = point[0];
    fq[0] = uq[0] = 0;
    int fh = 0, ft = 1, uh = 0, ut = 1;
    long long top = point[0];
    for (int i = 1; i < n; i++) {
        if (fh < ft && fq[fh] < i - k) fh++;
        if (uh < ut && uq[uh] < i - k) uh++;
        if (fh < ft) fr[i] = fr[fq[fh]] + point[i];
        long long best = top;
        if (uh < ut && used[uq[uh]] > best) best = used[uq[uh]];
        used[i] = best + point[i];
        if (fr[i] > top) top = fr[i];
        while (ft > fh && fr[fq[ft - 1]] <= fr[i]) ft--;
        fq[ft++] = i;
        while (ut > uh && used[uq[ut - 1]] <= used[i]) ut--;
        uq[ut++] = i;
    }
    long long answer = fr[n - 1] > used[n - 1] ? fr[n - 1] : used[n - 1];
    free(fr); free(used); free(fq); free(uq);
    return answer;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* point = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &point[i]);
    printf("%lld\n", best_score(n, k, point));
    free(point);
    return 0;
}
