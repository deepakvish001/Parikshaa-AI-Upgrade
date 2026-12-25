#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the words of line into out in reverse order, one space between them. */
void reverse_words(const char* line, char* out) {
    int size = 0;
    int end = (int)strlen(line);
    while (end > 0) {
        while (end > 0 && line[end - 1] == ' ') end--;
        int start = end;
        while (start > 0 && line[start - 1] != ' ') start--;
        if (start < end) {
            if (size > 0) out[size++] = ' ';
            memcpy(out + size, line + start, end - start);
            size += end - start;
        }
        end = start;
    }
    out[size] = '\0';
}

int main(void) {
    static char line[500010], out[500010];
    if (!fgets(line, sizeof line, stdin)) return 0;
    line[strcspn(line, "\r\n")] = '\0';
    reverse_words(line, out);
    puts(out);
    return 0;
}
