#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the shortest part (or "-") into out, which has room for the whole text. */
void smallest_part(const char* text, const char* word, char* out) {
    int n = (int)strlen(text), m = (int)strlen(word);
    int start = -1, len = n + 1;
    int i = 0;
    while (i < n) {
        int j = 0;
        while (i < n) {
            if (text[i] == word[j]) {
                if (++j == m) break;
            }
            i++;
        }
        if (j < m) break;
        int end = i;
        j = m - 1;
        while (1) {
            if (text[i] == word[j]) {
                if (--j < 0) break;
            }
            i--;
        }
        if (end - i + 1 < len) {
            start = i;
            len = end - i + 1;
        }
        i++;
    }
    if (start < 0) {
        strcpy(out, "-");
    } else {
        memcpy(out, text + start, len);
        out[len] = '\0';
    }
}

int main(void) {
    static char text[20005], word[105], out[20005];
    if (scanf("%20000s %100s", text, word) != 2) return 0;
    smallest_part(text, word, out);
    printf("%s\n", out);
    return 0;
}
