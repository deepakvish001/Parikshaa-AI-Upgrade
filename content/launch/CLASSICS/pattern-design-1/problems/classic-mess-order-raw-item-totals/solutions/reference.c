#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* x, const void* y) {
    return *(const int*)x - *(const int*)y;
}

/* a, b: cells {row, column, value}. Writes the non-zero cells of C, sorted, into out and returns their number. */
int multiply(int r, int m, int c, int p, int a[][3], int q, int b[][3], long long out[][3]) {
    int* a_head = (int*)malloc((r + 1) * sizeof(int));
    int* b_head = (int*)malloc((m + 1) * sizeof(int));
    int* a_next = (int*)malloc(p * sizeof(int));
    int* b_next = (int*)malloc(q * sizeof(int));
    long long* acc = (long long*)calloc(c + 1, sizeof(long long));
    char* seen = (char*)calloc(c + 1, 1);
    int* touched = (int*)malloc((c + 1) * sizeof(int));
    for (int i = 0; i <= r; i++) a_head[i] = -1;
    for (int k = 0; k <= m; k++) b_head[k] = -1;
    for (int x = 0; x < p; x++) {
        a_next[x] = a_head[a[x][0]];
        a_head[a[x][0]] = x;
    }
    for (int y = 0; y < q; y++) {
        b_next[y] = b_head[b[y][0]];
        b_head[b[y][0]] = y;
    }
    int total = 0;
    for (int i = 1; i <= r; i++) {
        int count = 0;
        for (int x = a_head[i]; x >= 0; x = a_next[x]) {
            for (int y = b_head[a[x][1]]; y >= 0; y = b_next[y]) {
                int j = b[y][1];
                if (!seen[j]) {
                    seen[j] = 1;
                    touched[count++] = j;
                }
                acc[j] += (long long)a[x][2] * b[y][2];
            }
        }
        qsort(touched, count, sizeof(int), by_value);
        for (int t = 0; t < count; t++) {
            int j = touched[t];
            if (acc[j] != 0) {
                out[total][0] = i;
                out[total][1] = j;
                out[total][2] = acc[j];
                total++;
            }
            acc[j] = 0;
            seen[j] = 0;
        }
    }
    free(a_head);
    free(b_head);
    free(a_next);
    free(b_next);
    free(acc);
    free(seen);
    free(touched);
    return total;
}

int a[20000][3], b[20000][3];
long long out[40000][3];

int main(void) {
    int r, m, c, p, q;
    if (scanf("%d %d %d %d %d", &r, &m, &c, &p, &q) != 5) return 0;
    for (int x = 0; x < p; x++) scanf("%d %d %d", &a[x][0], &a[x][1], &a[x][2]);
    for (int y = 0; y < q; y++) scanf("%d %d %d", &b[y][0], &b[y][1], &b[y][2]);
    int total = multiply(r, m, c, p, a, q, b, out);
    printf("%d\n", total);
    for (int t = 0; t < total; t++) printf("%lld %lld %lld\n", out[t][0], out[t][1], out[t][2]);
    return 0;
}
