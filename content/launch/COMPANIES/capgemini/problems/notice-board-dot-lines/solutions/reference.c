#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Print the finished lines of the n words, each exactly width long. */
void format_notice(char** words, int n, int width) {
    char text[128];
    int start = 0, number = 0;
    while (start < n) {
        int end = start + 1;
        int length = (int)strlen(words[start]);
        while (end < n && length + 1 + (int)strlen(words[end]) <= width) {
            length += 1 + (int)strlen(words[end]);
            end++;
        }
        int gaps = end - start - 1;
        number++;
        memset(text, '.', width);
        text[width] = 0;
        int at = 0;
        if (end < n && gaps == 0) at = (width - length) / 2;
        int each = 1, extra = 0;
        if (end < n && gaps > 0) {
            int dots = width - length + gaps;
            each = dots / gaps;
            extra = dots % gaps;
        }
        for (int i = start; i < end; i++) {
            int size = (int)strlen(words[i]);
            memcpy(text + at, words[i], size);
            at += size;
            int gap = i - start;
            if (gap < gaps) {
                int more = number % 2 == 1 ? gap < extra : gap >= gaps - extra;
                at += each + more;
            }
        }
        puts(text);
        start = end;
    }
}

int main(void) {
    int n, width;
    if (scanf("%d %d", &n, &width) != 2) return 0;
    char** words = (char**)malloc(n * sizeof(char*));
    for (int i = 0; i < n; i++) {
        words[i] = (char*)malloc(128);
        scanf("%100s", words[i]);
    }
    format_notice(words, n, width);
    return 0;
}
