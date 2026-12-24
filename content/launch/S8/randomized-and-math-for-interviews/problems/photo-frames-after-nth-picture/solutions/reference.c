#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* draws[0] is r_(k+1). Query j is (t[j], f[j]). Write the answers into answers[]. */
void frame_photos(int n, int k, const int* draws, int q, const int* t, const int* f, int* answers) {
    int* start = (int*)calloc(k + 2, sizeof(int));
    int* fill = (int*)calloc(k + 2, sizeof(int));
    int* list = (int*)malloc((n + 1) * sizeof(int));
    for (int p = 1; p <= k; p++) start[p + 1] = 1;
    for (int i = k + 1; i <= n; i++) {
        int p = draws[i - k - 1] % i + 1;
        if (p <= k) start[p + 1]++;
    }
    for (int p = 1; p <= k; p++) start[p + 1] += start[p];
    for (int p = 1; p <= k; p++) {
        fill[p] = start[p];
        list[fill[p]++] = p;
    }
    for (int i = k + 1; i <= n; i++) {
        int p = draws[i - k - 1] % i + 1;
        if (p <= k) list[fill[p]++] = i;
    }
    for (int j = 0; j < q; j++) {
        int lo = start[f[j]], hi = start[f[j] + 1];
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (list[mid] <= t[j]) lo = mid + 1;
            else hi = mid;
        }
        answers[j] = lo > start[f[j]] ? list[lo - 1] : 0;
    }
    free(start);
    free(fill);
    free(list);
}

int main(void) {
    int n, k, q;
    if (scanf("%d %d %d", &n, &k, &q) != 3) return 0;
    int* draws = (int*)malloc((n - k + 1) * sizeof(int));
    for (int i = 0; i < n - k; i++) scanf("%d", &draws[i]);
    int* t = (int*)malloc(q * sizeof(int));
    int* f = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < q; i++) scanf("%d %d", &t[i], &f[i]);
    int* answers = (int*)malloc(q * sizeof(int));
    frame_photos(n, k, draws, q, t, f, answers);
    for (int i = 0; i < q; i++) printf("%d\n", answers[i]);
    return 0;
}
