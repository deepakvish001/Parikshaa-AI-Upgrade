#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int half_angle(int hh, int mm) {
    int d = abs(60 * (hh % 12) + mm - 12 * mm);
    return d < 720 - d ? d : 720 - d;
}

int main(void) {
    int count[361] = {0};
    for (int h = 0; h < 24; h++)
        for (int m = 0; m < 60; m++) count[half_angle(h, m)]++;
    int q;
    if (scanf("%d", &q) != 1) return 0;
    char kind[4], s[16];
    char *out = malloc((size_t)q * 8 + 16);
    size_t len = 0;
    for (int i = 0; i < q; i++) {
        if (scanf("%3s %15s", kind, s) != 2) return 0;
        if (kind[0] == 'T') {
            int hh = (s[0] - '0') * 10 + (s[1] - '0');
            int mm = (s[3] - '0') * 10 + (s[4] - '0');
            int x = half_angle(hh, mm);
            len += sprintf(out + len, x % 2 ? "%d.5\n" : "%d\n", x / 2);
        } else {
            int a = 2 * atoi(s) + (strchr(s, '.') != NULL);
            len += sprintf(out + len, "%d\n", count[a]);
        }
    }
    fwrite(out, 1, len, stdout);
    free(out);
    return 0;
}
