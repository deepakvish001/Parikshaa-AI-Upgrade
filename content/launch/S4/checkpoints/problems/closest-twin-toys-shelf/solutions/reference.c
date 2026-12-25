#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the smallest gap (or -1) and writes the kind (or -1). */
int closest_twins(const int* t, int n, int* kind) {
    int* last = (int*)malloc(100001 * sizeof(int));
    for (int x = 0; x <= 100000; x++) last[x] = -1;
    int gap = -1;
    *kind = -1;
    for (int i = 0; i < n; i++) {
        int x = t[i];
        if (last[x] >= 0 && (gap == -1 || i - last[x] < gap)) {
            gap = i - last[x];
            *kind = x;
        }
        last[x] = i;
    }
    free(last);
    return gap;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* t = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &t[i]);
    int kind;
    int gap = closest_twins(t, n, &kind);
    printf("%d %d\n", gap, kind);
    free(t);
    return 0;
}
