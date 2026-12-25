#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the shortened string in new memory. */
char* write_short(const char* s) {
    size_t n = strlen(s);
    char* out = (char*)malloc(n + 16);
    size_t used = 0, i = 0;
    while (i < n) {
        size_t j = i;
        while (j < n && s[j] == s[i]) j++;
        size_t length = j - i;
        if (length >= 3) {
            used += (size_t)sprintf(out + used, "%c%zu", s[i], length);
        } else {
            for (size_t k = 0; k < length; k++) out[used++] = s[i];
        }
        i = j;
    }
    out[used] = '\0';
    return out;
}

int main(void) {
    static char s[200005];
    if (scanf("%200000s", s) != 1) return 0;
    char* out = write_short(s);
    puts(out);
    free(out);
    return 0;
}
