#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the k smallest free numbers into out. */
void first_missing(int* a, int n, int k, int* out) {
    for (int i = 0; i < n; i++) {
        while (a[i] >= 1 && a[i] <= n && a[a[i] - 1] != a[i]) {
            int j = a[i] - 1, t = a[j];
            a[j] = a[i];
            a[i] = t;
        }
    }
    int size = 0;
    for (int i = 0; i < n; i++) {
        if (a[i] != i + 1 && size < k) out[size++] = i + 1;
    }
    char* large = (char*)calloc(k + 1, 1);
    for (int i = 0; i < n; i++) {
        if (a[i] > n && a[i] <= n + k) large[a[i] - n] = 1;
    }
    for (int step = 1; size < k; step++) {
        if (!large[step]) out[size++] = n + step;
    }
    free(large);
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* entries = (int*)malloc(n * sizeof(int));
    int* out = (int*)malloc(k * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &entries[i]);
    first_missing(entries, n, k, out);
    for (int i = 0; i < k; i++) printf("%d ", out[i]);
    printf("\n");
    free(entries);
    free(out);
    return 0;
}
