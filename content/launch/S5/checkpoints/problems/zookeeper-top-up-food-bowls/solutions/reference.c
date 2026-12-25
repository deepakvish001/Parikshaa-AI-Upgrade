#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the grams recorded by the actions of type 2 into taken and returns how many there are. */
int bowl_log(int q, const int* kind, const int* a, const int* b, int* taken) {
    int* grams = malloc((size_t)q * sizeof(int));
    int* extra = malloc((size_t)q * sizeof(int));
    int size = 0, count = 0;
    for (int i = 0; i < q; i++) {
        if (kind[i] == 1) {
            grams[size] = a[i];
            extra[size] = 0;
            size++;
        } else if (kind[i] == 2) {
            if (size == 0) {
                taken[count++] = -1;
                continue;
            }
            size--;
            taken[count++] = grams[size] + extra[size];
            if (size > 0) extra[size - 1] += extra[size];
        } else if (size > 0) {
            extra[size - 1] += b[i];
            if (a[i] < size) extra[size - 1 - a[i]] -= b[i];
        }
    }
    free(grams);
    free(extra);
    return count;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    int* kind = calloc((size_t)q, sizeof(int));
    int* a = calloc((size_t)q, sizeof(int));
    int* b = calloc((size_t)q, sizeof(int));
    int* taken = calloc((size_t)q, sizeof(int));
    for (int i = 0; i < q; i++) {
        scanf("%d", &kind[i]);
        if (kind[i] != 2) scanf("%d", &a[i]);
        if (kind[i] == 3) scanf("%d", &b[i]);
    }
    int count = bowl_log(q, kind, a, b, taken);
    for (int i = 0; i < count; i++) printf("%d\n", taken[i]);
    free(kind);
    free(a);
    free(b);
    free(taken);
    return 0;
}
