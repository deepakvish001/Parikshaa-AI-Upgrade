#include <stdio.h>
#include <string.h>

static char s[200005];

int main(void) {
    int n, k;
    if (scanf("%d %d %200000s", &n, &k, s) != 3) return 0;
    int ones = 0, l = 0, bestLen = n + 1, bestL = 0;
    for (int r = 0; r < n; r++) {
        if (s[r] == '1') ones++;
        while (ones > k) {
            if (s[l] == '1') ones--;
            l++;
        }
        while (l <= r && s[l] == '0') l++;
        if (ones == k && s[r] == '1') {
            int length = r - l + 1;
            if (length < bestLen ||
                (length == bestLen && memcmp(s + l, s + bestL, (size_t)length) < 0)) {
                bestLen = length;
                bestL = l;
            }
        }
    }
    if (bestLen > n) {
        puts("NONE");
    } else {
        fwrite(s + bestL, 1, (size_t)bestLen, stdout);
        putchar('\n');
    }
    return 0;
}
