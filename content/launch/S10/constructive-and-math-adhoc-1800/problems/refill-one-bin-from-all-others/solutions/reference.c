#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the picked bins into a new array *out and returns how many, or -1. */
int refill_moves(int k, const int* a, const int* b, int** out) {
    long long difference = 0;
    int low = 0;
    *out = NULL;
    for (int i = 0; i < k; i++) {
        difference += a[i] - b[i];
        if (a[i] - b[i] > low) low = a[i] - b[i];
    }
    if (difference != 0) return -1;
    int rest = ((a[0] - b[0]) % k + k) % k;
    for (int i = 0; i < k; i++)
        if (((a[i] - b[i]) % k + k) % k != rest) return -1;
    int m = low + ((rest - low) % k + k) % k;
    int* first = (int*)calloc(m + 2, sizeof(int));
    for (int i = 0; i < k; i++) {
        int picks = (b[i] - a[i] + m) / k;
        for (int t = 0; t < picks; t++) {
            int d = a[i] + k * t + 1;
            first[d < m ? d : m]++;
        }
    }
    int used = 0;
    for (int step = 1; step <= m; step++) {
        int here = first[step];
        first[step] = used;
        used += here;
        if (used > step) {
            free(first);
            return -1;
        }
    }
    int* order = (int*)calloc(m + 1, sizeof(int));
    for (int i = 0; i < k; i++) {
        int picks = (b[i] - a[i] + m) / k;
        for (int t = 0; t < picks; t++) {
            int d = a[i] + k * t + 1;
            order[first[d < m ? d : m]++] = i + 1;
        }
    }
    free(first);
    *out = order;
    return m;
}

int main(void) {
    int k;
    if (scanf("%d", &k) != 1) return 0;
    int* a = (int*)calloc(k, sizeof(int));
    int* b = (int*)calloc(k, sizeof(int));
    for (int i = 0; i < k; i++) scanf("%d", &a[i]);
    for (int i = 0; i < k; i++) scanf("%d", &b[i]);
    int* order = NULL;
    int m = refill_moves(k, a, b, &order);
    printf("%d\n", m);
    for (int i = 0; i < m; i++) printf("%s%d", i ? " " : "", order[i]);
    if (m > 0) printf("\n");
    free(a); free(b); free(order);
    return 0;
}
