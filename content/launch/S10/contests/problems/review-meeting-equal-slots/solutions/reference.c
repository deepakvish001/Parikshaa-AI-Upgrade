#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the largest number of pull requests for each question into out. */
void meeting_lengths(const int* a, int n, const int* s, const long long* x, int q, int* out) {
    static int table[17][35001];
    for (int i = 0; i < n; i++) table[0][i] = a[i];
    for (int k = 1, width = 1; 2 * width <= n; k++, width *= 2)
        for (int i = 0; i + 2 * width <= n; i++)
            table[k][i] = table[k - 1][i] > table[k - 1][i + width] ? table[k - 1][i] : table[k - 1][i + width];
    for (int t = 0; t < q; t++) {
        int left = s[t] - 1;
        int low = 0, high = n - left;
        while (low < high) {
            int mid = (low + high + 1) / 2;
            int k = 31 - __builtin_clz(mid);
            int first = table[k][left], second = table[k][left + mid - (1 << k)];
            long long top = first > second ? first : second;
            if (top * mid <= x[t]) low = mid;
            else high = mid - 1;
        }
        out[t] = low;
    }
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* a = malloc(n * sizeof(int));
    int* s = malloc(q * sizeof(int));
    long long* x = malloc(q * sizeof(long long));
    int* out = calloc(q, sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int t = 0; t < q; t++) scanf("%d %lld", &s[t], &x[t]);
    meeting_lengths(a, n, s, x, q, out);
    for (int t = 0; t < q; t++) printf("%d%c", out[t], t + 1 < q ? ' ' : '\n');
    free(a);
    free(s);
    free(x);
    free(out);
    return 0;
}
