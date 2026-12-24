#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int count_mirrored(const char* s) {
    int n = (int)strlen(s);
    char* pal = (char*)calloc(n + 1, 1);
    int total = 0;
    for (int j = 0; j < n; j++) {
        for (int i = 0; i < j; i++) {
            pal[i] = s[i] == s[j] && (j - i < 3 || pal[i + 1]);
            total += pal[i];
        }
        pal[j] = 1;
    }
    free(pal);
    return total;
}

int main(void) {
    static char s[2005];
    if (scanf("%2004s", s) != 1) return 0;
    printf("%d\n", count_mirrored(s));
    return 0;
}
