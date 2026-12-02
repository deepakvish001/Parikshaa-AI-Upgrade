#include <stdio.h>
#include <stdlib.h>

/* Reads the next non-negative integer from stdin. */
static int read_int(void) {
    int c = getchar();
    while (c != EOF && (c < '0' || c > '9')) c = getchar();
    int x = 0;
    while (c >= '0' && c <= '9') {
        x = x * 10 + (c - '0');
        c = getchar();
    }
    return x;
}

int main(void) {
    int t = read_int();
    int *a = malloc(sizeof(int) * 200001);
    while (t-- > 0) {
        int n = read_int(), k = read_int();
        for (int i = 0; i < n; i++) a[i] = read_int();
        int cnt[30] = {0};   /* cnt[b] = days of the window a[l..r] with bit b */
        int cur = 0, l = 0, best = -1;
        for (int r = 0; r < n; r++) {
            for (int b = 0; b < 30; b++)
                if (a[r] >> b & 1) cnt[b]++;
            cur |= a[r];
            while (l < r) {
                int lost = 0;
                for (int b = 0; b < 30; b++)
                    if ((a[l] >> b & 1) && cnt[b] == 1) lost |= 1 << b;
                if ((cur ^ lost) < k) break;
                for (int b = 0; b < 30; b++)
                    if (a[l] >> b & 1) cnt[b]--;
                cur ^= lost;
                l++;
            }
            if (cur >= k) {
                int length = r - l + 1;
                if (best == -1 || length < best) best = length;
            }
        }
        printf("%d\n", best);
    }
    free(a);
    return 0;
}
