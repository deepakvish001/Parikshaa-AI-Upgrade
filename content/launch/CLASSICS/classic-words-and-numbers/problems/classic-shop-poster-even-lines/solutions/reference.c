#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static char* build(char** words, int start, int end, int letters, int width, int last) {
    char* text = (char*)malloc(width + 1);
    int gaps = end - start - 1;
    int each = 0, extra = 0, used = 0;
    if (!last && gaps > 0) {
        each = (width - letters) / gaps;
        extra = (width - letters) % gaps;
    }
    for (int k = start; k < end; k++) {
        if (k > start) {
            int dots = (last || gaps == 0) ? 1 : each + (k - start - 1 < extra ? 1 : 0);
            memset(text + used, '.', dots);
            used += dots;
        }
        int len = (int)strlen(words[k]);
        memcpy(text + used, words[k], len);
        used += len;
    }
    memset(text + used, '.', width - used);
    text[width] = '\0';
    return text;
}

/* Returns the lines of the poster (each width characters) and writes their number. */
char** justify(int n, char** words, int width, int* line_count) {
    *line_count = 0;
    char** lines = (char**)malloc(n * sizeof(char*));
    int start = 0, letters = 0;
    for (int i = 0; i < n; i++) {
        int len = (int)strlen(words[i]);
        if (letters + len + (i - start) > width) {
            lines[(*line_count)++] = build(words, start, i, letters, width, 0);
            start = i;
            letters = 0;
        }
        letters += len;
    }
    lines[(*line_count)++] = build(words, start, n, letters, width, 1);
    return lines;
}

int main(void) {
    int n, width;
    if (scanf("%d %d", &n, &width) != 2) return 0;
    char** words = (char**)malloc(n * sizeof(char*));
    for (int i = 0; i < n; i++) {
        words[i] = (char*)malloc(24);
        if (scanf("%23s", words[i]) != 1) return 0;
    }
    int count;
    char** lines = justify(n, words, width, &count);
    for (int i = 0; i < count; i++) puts(lines[i]);
    return 0;
}
