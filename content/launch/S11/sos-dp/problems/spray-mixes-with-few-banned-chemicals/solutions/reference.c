#include <stdio.h>
#include <stdlib.h>
#include <string.h>

void usable_mixes(int m, int k, const int* a, int n, const int* s, int q, int* out) {
    int size = 1 << m;
    int* f[3] = {0, 0, 0};
    for (int j = 0; j <= k; j++) f[j] = (int*)calloc(size, sizeof(int));
    for (int i = 0; i < n; i++) f[0][a[i]]++;
    for (int b = 0; b < m; b++)
        for (int low = 0; low < size; low++) {
            if (low >> b & 1) continue;
            int high = low | (1 << b);
            for (int j = k; j >= 0; j--) {
                int old = f[j][low];
                if (j) f[j][low] += f[j - 1][high];
                f[j][high] += old;
            }
        }
    for (int i = 0; i < q; i++) {
        out[i] = 0;
        for (int j = 0; j <= k; j++) out[i] += f[j][s[i]];
    }
    for (int j = 0; j <= k; j++) free(f[j]);
}

int main(void) {
    int n, q, m, k;
    if (scanf("%d %d %d %d", &n, &q, &m, &k) != 4) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    int* s = (int*)malloc(q * sizeof(int));
    int* out = (int*)calloc(q, sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < q; i++) scanf("%d", &s[i]);
    usable_mixes(m, k, a, n, s, q, out);
    for (int i = 0; i < q; i++) printf("%d ", out[i]);
    printf("\n");
    free(a);
    free(s);
    free(out);
    return 0;
}
