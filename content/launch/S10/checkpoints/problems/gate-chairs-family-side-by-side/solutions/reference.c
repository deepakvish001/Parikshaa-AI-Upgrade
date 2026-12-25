#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes one answer for every family into out. */
void last_moment(int n, int k, const int* chair, int q, const int* families, int* out) {
    int* len = (int*)calloc(n + 2, sizeof(int));
    int* best = (int*)calloc(k + 1, sizeof(int));
    char* taken = (char*)calloc(n + 2, 1);
    for (int i = 0; i < k; i++) taken[chair[i]] = 1;
    int run = 0;
    for (int c = 1; c <= n + 1; c++) {
        if (c <= n && !taken[c]) {
            run++;
        } else if (run) {
            len[c - 1] = run;
            len[c - run] = run;
            if (run > best[k]) best[k] = run;
            run = 0;
        }
    }
    for (int t = k; t >= 1; t--) {
        int c = chair[t - 1];
        taken[c] = 0;
        int left = c > 1 && !taken[c - 1] ? len[c - 1] : 0;
        int right = c < n && !taken[c + 1] ? len[c + 1] : 0;
        int joined = left + right + 1;
        len[c - left] = joined;
        len[c + right] = joined;
        best[t - 1] = joined > best[t] ? joined : best[t];
    }
    for (int i = 0; i < q; i++) {
        int lo = 0, hi = k + 1;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (best[mid] >= families[i]) lo = mid + 1;
            else hi = mid;
        }
        out[i] = lo - 1;
    }
    free(len);
    free(best);
    free(taken);
}

int main(void) {
    int n, k, q;
    if (scanf("%d %d %d", &n, &k, &q) != 3) return 0;
    int* chair = (int*)malloc(k * sizeof(int));
    int* families = (int*)malloc(q * sizeof(int));
    int* out = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < k; i++) scanf("%d", &chair[i]);
    for (int i = 0; i < q; i++) scanf("%d", &families[i]);
    last_moment(n, k, chair, q, families, out);
    for (int i = 0; i < q; i++) printf("%d ", out[i]);
    printf("\n");
    free(chair);
    free(families);
    free(out);
    return 0;
}
