#include <stdio.h>
#include <stdlib.h>

/* Two pointers over a window with at most k zeros. */
static char s[200005];

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    char *out = malloc((size_t)t * 8 + 1);
    size_t pos = 0;
    for (int tc = 0; tc < t; tc++) {
        int n, k;
        if (scanf("%d %d %200000s", &n, &k, s) != 3) return 0;
        int best = 0, zeros = 0, left = 0;
        for (int right = 0; right < n; right++) {
            if (s[right] == '0') zeros++;
            while (zeros > k) {
                if (s[left] == '0') zeros--;
                left++;
            }
            if (right - left + 1 > best) best = right - left + 1;
        }
        pos += sprintf(out + pos, "%d\n", best);
    }
    fwrite(out, 1, pos, stdout);
    free(out);
    return 0;
}
