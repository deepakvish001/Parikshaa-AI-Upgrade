#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* writes the k-th longest shared tour, or "-1", into out */
void kth_tour(const char* a, const char* b, long long k, char* out) {
    static int na[305][26], nb[305][26], len[305][305];
    static long long ways[305][305];
    const long long cap = 2000000000000LL;
    int n = strlen(a), m = strlen(b);
    for (int c = 0; c < 26; c++) na[n][c] = nb[m][c] = -1;
    for (int i = n - 1; i >= 0; i--) {
        memcpy(na[i], na[i + 1], sizeof(na[i]));
        na[i][a[i] - 'a'] = i;
    }
    for (int j = m - 1; j >= 0; j--) {
        memcpy(nb[j], nb[j + 1], sizeof(nb[j]));
        nb[j][b[j] - 'a'] = j;
    }
    for (int i = n; i >= 0; i--) {
        for (int j = m; j >= 0; j--) {
            len[i][j] = 0;
            ways[i][j] = 1;
            if (i == n || j == m) continue;
            if (a[i] == b[j]) len[i][j] = len[i + 1][j + 1] + 1;
            else len[i][j] = len[i + 1][j] > len[i][j + 1] ? len[i + 1][j] : len[i][j + 1];
            if (!len[i][j]) continue;
            long long total = 0;
            for (int c = 0; c < 26; c++) {
                int p = na[i][c], q = nb[j][c];
                if (p >= 0 && q >= 0 && len[p + 1][q + 1] + 1 == len[i][j]) total += ways[p + 1][q + 1];
            }
            ways[i][j] = total < cap ? total : cap;
        }
    }
    if (len[0][0] == 0 || k > ways[0][0]) {
        strcpy(out, "-1");
        return;
    }
    int i = 0, j = 0, at = 0;
    while (len[i][j]) {
        for (int c = 0; c < 26; c++) {
            int p = na[i][c], q = nb[j][c];
            if (p < 0 || q < 0 || len[p + 1][q + 1] + 1 != len[i][j]) continue;
            if (k > ways[p + 1][q + 1]) {
                k -= ways[p + 1][q + 1];
            } else {
                out[at++] = 'a' + c;
                i = p + 1;
                j = q + 1;
                break;
            }
        }
    }
    out[at] = 0;
}

int main(void) {
    static char a[310], b[310], out[310];
    long long k;
    if (scanf("%309s %309s %lld", a, b, &k) != 3) return 0;
    kth_tour(a, b, k, out);
    printf("%s\n", out);
    return 0;
}
