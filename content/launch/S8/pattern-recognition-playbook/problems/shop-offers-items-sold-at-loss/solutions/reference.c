#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* offers holds q triples l, r, d. Returns the number of loss items and writes the first one (or 0). */
int loss_items(int n, const long long* margin, int q, const int* offers, int* first_item) {
    long long* change = (long long*)calloc(n + 2, sizeof(long long));
    for (int i = 0; i < q; i++) {
        change[offers[3 * i]] += offers[3 * i + 2];
        change[offers[3 * i + 1] + 1] -= offers[3 * i + 2];
    }
    long long cut = 0;
    int lost = 0;
    *first_item = 0;
    for (int item = 1; item <= n; item++) {
        cut += change[item];
        if (cut > margin[item - 1]) {
            lost++;
            if (*first_item == 0) *first_item = item;
        }
    }
    free(change);
    return lost;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    long long* margin = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &margin[i]);
    int* offers = (int*)malloc(3 * q * sizeof(int));
    for (int i = 0; i < 3 * q; i++) scanf("%d", &offers[i]);
    int first;
    int lost = loss_items(n, margin, q, offers, &first);
    printf("%d %d\n", lost, first);
    free(margin);
    free(offers);
    return 0;
}
