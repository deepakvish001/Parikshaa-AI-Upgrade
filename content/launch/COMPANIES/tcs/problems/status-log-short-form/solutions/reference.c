#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* writes the shorter log into out */
void short_log(const char* log, char* out) {
    int n = (int)strlen(log);
    int start = 0, at = 0;
    while (start < n) {
        int end = start, capital = 0;
        while (end < n && tolower(log[end]) == tolower(log[start])) {
            if (isupper(log[end])) capital = 1;
            end++;
        }
        char letter = (char)(capital ? toupper(log[start]) : tolower(log[start]));
        int left = end - start;
        while (left > 0) {
            int size = left < 9 ? left : 9;
            if (size >= 3) {
                out[at++] = (char)('0' + size);
                out[at++] = letter;
            } else {
                for (int i = 0; i < size; i++) out[at++] = letter;
            }
            left -= size;
        }
        start = end;
    }
    out[at] = '\0';
}

int main(void) {
    static char log[100005], out[200010];
    if (scanf("%100000s", log) != 1) return 0;
    short_log(log, out);
    printf("%s\n", out);
    return 0;
}
