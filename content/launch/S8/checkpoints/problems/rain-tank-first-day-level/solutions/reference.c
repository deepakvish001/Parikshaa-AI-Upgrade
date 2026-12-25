#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the answer of question i into out[i]. */
void first_days(int n, const int* change, int q, const int* asks, int* out) {
    int* peak = (int*)malloc(n * sizeof(int));
    int balance = 0, best = 0;
    for (int i = 0; i < n; i++) {
        balance += change[i];
        if (balance > best) best = balance;
        peak[i] = best;
    }
    for (int i = 0; i < q; i++) {
        int lo = 0, hi = n;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (peak[mid] < asks[i]) lo = mid + 1;
            else hi = mid;
        }
        out[i] = lo < n ? lo + 1 : -1;
    }
    free(peak);
}

int main(void) {
    static int change[50000], asks[50000], out[50000];
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &change[i]);
    for (int i = 0; i < q; i++) scanf("%d", &asks[i]);
    first_days(n, change, q, asks, out);
    for (int i = 0; i < q; i++) printf("%s%d", i ? " " : "", out[i]);
    printf("\n");
    return 0;
}
