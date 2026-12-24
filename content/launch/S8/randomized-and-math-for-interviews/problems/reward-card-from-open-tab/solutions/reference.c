#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* For order k (l[k], r[k], d[k]) write the card number, or -1, into answers[k]. */
void pick_cards(int n, const int* weights, int q, const int* l, const int* r, const long long* d, int* answers) {
    long long* total = (long long*)malloc((n + 1) * sizeof(long long));
    total[0] = 0;
    for (int i = 0; i < n; i++) total[i + 1] = total[i] + weights[i];
    for (int k = 0; k < q; k++) {
        long long size = total[r[k]] - total[l[k] - 1];
        if (size == 0) {
            answers[k] = -1;
            continue;
        }
        long long position = total[l[k] - 1] + d[k] % size;
        int lo = l[k], hi = r[k];
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (total[mid] > position) hi = mid;
            else lo = mid + 1;
        }
        answers[k] = lo;
    }
    free(total);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* weights = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &weights[i]);
    int* l = (int*)malloc(q * sizeof(int));
    int* r = (int*)malloc(q * sizeof(int));
    long long* d = (long long*)malloc(q * sizeof(long long));
    for (int i = 0; i < q; i++) scanf("%d %d %lld", &l[i], &r[i], &d[i]);
    int* answers = (int*)malloc(q * sizeof(int));
    pick_cards(n, weights, q, l, r, d, answers);
    for (int i = 0; i < q; i++) printf("%d\n", answers[i]);
    return 0;
}
