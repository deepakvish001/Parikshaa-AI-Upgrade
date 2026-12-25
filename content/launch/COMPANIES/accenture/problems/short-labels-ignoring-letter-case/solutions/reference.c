#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* writes the short form of s into out (at least strlen(s) + 1 bytes) */
void short_label(const char* s, char* out) {
    int n = strlen(s), i = 0, at = 0;
    while (i < n) {
        int j = i + 1;
        while (j < n && j - i < 9 && tolower((unsigned char)s[j]) == tolower((unsigned char)s[i])) j++;
        int length = j - i;
        if (length >= 3) out[at++] = (char)('0' + length);
        out[at++] = s[i];
        if (length == 2) out[at++] = s[i];
        i = j;
    }
    out[at] = '\0';
}

int main(void) {
    static char s[100005], out[100005];
    if (scanf("%100004s", s) != 1) return 0;
    short_label(s, out);
    puts(out);
    return 0;
}
