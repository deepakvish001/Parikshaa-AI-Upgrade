#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* returns the shortest length and writes the number of garlands mod 1e9+7 */
int count_garlands(const char* a, const char* b, int* count_out) {
    const int mod = 1000000007;
    int n = strlen(a), m = strlen(b);
    static int len[1100], ways[1100];
    for (int j = 0; j <= m; j++) { len[j] = j; ways[j] = 1; }
    for (int i = 1; i <= n; i++) {
        int dl = len[0], dw = ways[0];
        len[0] = i;
        for (int j = 1; j <= m; j++) {
            int ul = len[j], uw = ways[j];
            if (a[i - 1] == b[j - 1]) {
                len[j] = dl + 1;
                ways[j] = dw;
            } else if (ul < len[j - 1]) {
                len[j] = ul + 1;
            } else if (len[j - 1] < ul) {
                len[j] = len[j - 1] + 1;
                ways[j] = ways[j - 1];
            } else {
                len[j] = ul + 1;
                ways[j] = (uw + ways[j - 1]) % mod;
            }
            dl = ul;
            dw = uw;
        }
    }
    *count_out = ways[m];
    return len[m];
}

int main(void) {
    static char a[1100], b[1100];
    if (scanf("%1099s %1099s", a, b) != 2) return 0;
    int ways;
    int length = count_garlands(a, b, &ways);
    printf("%d %d\n", length, ways);
    return 0;
}
