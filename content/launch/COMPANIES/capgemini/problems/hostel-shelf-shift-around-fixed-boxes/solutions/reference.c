#include <stdio.h>
#include <stdlib.h>
#include <string.h>

void rotate_free(int* a, int n, const char* bolted, long long k) {
    int* free_at = (int*)malloc(n * sizeof(int));
    int* values = (int*)malloc(n * sizeof(int));
    int m = 0;
    for (int i = 0; i < n; i++)
        if (bolted[i] == '.') {
            free_at[m] = i;
            values[m] = a[i];
            m++;
        }
    if (m > 0) {
        int shift = (int)(k % m);
        for (int i = 0; i < m; i++) a[free_at[(i + shift) % m]] = values[i];
    }
    free(free_at);
    free(values);
}

int main(void) {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    char* bolted = (char*)malloc(n + 1);
    scanf("%s", bolted);
    rotate_free(a, n, bolted, k);
    for (int i = 0; i < n; i++) printf("%d%c", a[i], i + 1 < n ? ' ' : '\n');
    free(a);
    free(bolted);
    return 0;
}
