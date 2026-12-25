#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Temple i has sizes[i] dials, listed one temple after another in dials. Writes marks[i] and total[i]. */
void meet_dials(int t, const int* sizes, const int* dials, int* marks, long long* total) {
    int n = 0, top = 1;
    for (int i = 0; i < t; i++) n += sizes[i];
    for (int i = 0; i < n; i++) if (dials[i] > top) top = dials[i];
    int* phi = (int*)malloc((top + 1) * sizeof(int));
    int* depth = (int*)calloc(top + 1, sizeof(int));
    for (int i = 0; i <= top; i++) phi[i] = i;
    for (int p = 2; p <= top; p++) {
        if (phi[p] == p)
            for (int x = p; x <= top; x += p) phi[x] -= phi[x] / p;
    }
    for (int x = 2; x <= top; x++) depth[x] = depth[phi[x]] + 1;
    int at = 0;
    for (int i = 0; i < t; i++) {
        int x = dials[at];
        long long sum = 0;
        for (int j = 0; j < sizes[i]; j++) {
            int y = dials[at + j];
            sum += depth[y];
            while (x != y) {
                if (x > y) x = phi[x];
                else y = phi[y];  // viz: right
            }
        }
        marks[i] = x;
        total[i] = sum - (long long)sizes[i] * depth[x];
        at += sizes[i];
    }
    free(phi);
    free(depth);
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    int* sizes = (int*)malloc(t * sizeof(int));
    int* dials = (int*)malloc(200000 * sizeof(int));
    int* marks = (int*)calloc(t, sizeof(int));
    long long* total = (long long*)calloc(t, sizeof(long long));
    int n = 0;
    for (int i = 0; i < t; i++) {
        scanf("%d", &sizes[i]);
        for (int j = 0; j < sizes[i]; j++) scanf("%d", &dials[n++]);
    }
    meet_dials(t, sizes, dials, marks, total);
    for (int i = 0; i < t; i++) printf("%d %lld\n", marks[i], total[i]);
    free(sizes);
    free(dials);
    free(marks);
    free(total);
    return 0;
}
