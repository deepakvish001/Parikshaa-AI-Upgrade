#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int fits_slip(const char* text, const char* pattern) {
    static char prev[1005], cur[1005];
    int n = strlen(text), m = strlen(pattern);
    memset(prev, 0, sizeof(prev));
    prev[0] = 1;
    for (int j = 2; j <= m; j++) prev[j] = pattern[j - 1] == '*' && prev[j - 2];
    for (int i = 0; i < n; i++) {
        char letter = text[i];
        memset(cur, 0, sizeof(cur));
        for (int j = 1; j <= m; j++) {
            char sign = pattern[j - 1];
            if (sign == '*') {
                char before = pattern[j - 2];
                cur[j] = cur[j - 2] || (prev[j] && (before == '.' || before == letter));
            } else {
                cur[j] = prev[j - 1] && (sign == '.' || sign == letter);
            }
        }
        memcpy(prev, cur, sizeof(prev));
    }
    return prev[m];
}

int main(void) {
    static char text[1005], pattern[1005];
    if (scanf("%1000s %1000s", text, pattern) != 2) return 0;
    puts(fits_slip(text, pattern) ? "YES" : "NO");
    return 0;
}
