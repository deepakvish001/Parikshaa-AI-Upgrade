#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Write the k-th ticket for every ks[i] into out[i]. */
void kth_tickets(int d, int q, const long long* ks, char out[][132]) {
    const long long LIMIT = 1000000000000000000LL;
    static long long ways[130][10];
    for (int c = 0; c < 10; c++) ways[0][c] = 1;
    for (int r = 1; r < 130; r++)
        for (int c = 0; c < 10; c++) {
            long long s = 0;
            for (int e = 0; e < 10; e++)
                if (abs(c - e) >= d) {
                    s += ways[r - 1][e];
                    if (s > LIMIT) s = LIMIT;
                }
            ways[r][c] = s;
        }
    for (int i = 0; i < q; i++) {
        long long k = ks[i];
        int length = 1;
        while (1) {
            long long total = 0;
            for (int c = 1; c < 10; c++) {
                total += ways[length - 1][c];
                if (total > LIMIT) total = LIMIT;
            }
            if (k <= total) break;
            k -= total;
            length++;
        }
        int len = 0;
        for (int r = length - 1; r >= 0; r--)
            for (int c = 0; c < 10; c++) {
                if ((len == 0 && c == 0) || (len > 0 && abs(c - (out[i][len - 1] - '0')) < d)) continue;
                if (k > ways[r][c]) {
                    k -= ways[r][c];
                } else {
                    out[i][len++] = (char)('0' + c);
                    break;
                }
            }
        out[i][len] = 0;
    }
}

int main(void) {
    int d, q;
    if (scanf("%d %d", &d, &q) != 2) return 0;
    static long long ks[1000];
    static char out[1000][132];
    for (int i = 0; i < q; i++) scanf("%lld", &ks[i]);
    kth_tickets(d, q, ks, out);
    for (int i = 0; i < q; i++) puts(out[i]);
    return 0;
}
