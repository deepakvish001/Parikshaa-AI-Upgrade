#include <stdio.h>

/* Try all 100 values of the shorter side a; a + b = p / 2 fixes b. */
int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    static char out[200000];
    int pos = 0;
    while (t--) {
        int x, p, fa = -1, fb = -1;
        if (scanf("%d %d", &x, &p) != 2) return 0;
        if (p % 2 == 0) {
            int q = p / 2;
            for (int a = 1; a <= 100; a++) {
                int b = q - a;
                if (b < a) break;
                if (b <= 100 && a * b == x) {
                    fa = a;
                    fb = b;
                    break;
                }
            }
        }
        if (fa < 0) pos += sprintf(out + pos, "-1\n");
        else pos += sprintf(out + pos, "%d %d\n", fa, fb);
    }
    fwrite(out, 1, pos, stdout);
    return 0;
}
