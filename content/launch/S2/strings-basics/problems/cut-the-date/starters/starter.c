#include <stdio.h>
#include <string.h>

/* s is a date written as DD-MM-YYYY. Write the same date as YYYY/MM/DD into out,
   and end it with '\0'. */
void reformat_date(const char *s, char *out) {
    /* TODO: your code here */
    strcpy(out, s);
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
