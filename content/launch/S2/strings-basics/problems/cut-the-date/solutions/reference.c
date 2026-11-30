#include <stdio.h>

/* s is DD-MM-YYYY: day at indexes 0-1, month at 3-4, year at 6-9.
   Writes YYYY/MM/DD into out (11 characters with the '\0'). */
void reformat_date(const char *s, char *out) {
    int k = 0;
    for (int i = 6; i <= 9; i++) out[k++] = s[i];
    out[k++] = '/';
    out[k++] = s[3];
    out[k++] = s[4];
    out[k++] = '/';
    out[k++] = s[0];
    out[k++] = s[1];
    out[k] = '\0';
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    char s[16], out[16];
    while (t--) {
        scanf("%15s", s);
        reformat_date(s, out);
        puts(out);
    }
    return 0;
}
