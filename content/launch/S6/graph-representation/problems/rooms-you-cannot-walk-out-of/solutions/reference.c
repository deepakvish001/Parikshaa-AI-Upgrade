#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* corridor i goes from a[i] to b[i]. Write the sorted trap rooms into traps and return how many. */
int trap_rooms(int n, int m, const int* a, const int* b, int* traps) {
    int* into = (int*)calloc(n + 1, sizeof(int));
    int* out = (int*)calloc(n + 1, sizeof(int));
    for (int i = 0; i < m; i++) {
        out[a[i]]++;
        into[b[i]]++;
    }
    int k = 0;
    for (int r = 1; r <= n; r++)
        if (into[r] > 0 && out[r] == 0) traps[k++] = r;
    free(into);
    free(out);
    return k;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* a = (int*)malloc((m + 1) * sizeof(int));
    int* b = (int*)malloc((m + 1) * sizeof(int));
    int* traps = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    int k = trap_rooms(n, m, a, b, traps);
    printf("%d\n", k);
    if (k > 0) {
        for (int i = 0; i < k; i++) printf("%d ", traps[i]);
        printf("\n");
    }
    return 0;
}
