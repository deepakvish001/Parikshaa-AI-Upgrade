#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* first is line 1. Returns line n in memory the caller frees. */
char* line_at(const char* first, int n) {
    int len = (int)strlen(first);
    char* line = (char*)malloc(len + 1);
    strcpy(line, first);
    for (int step = 1; step < n; step++) {
        char* out = (char*)malloc(2 * len + 16);
        int used = 0, i = 0;
        while (i < len) {
            int j = i;
            while (j < len && line[j] == line[i]) j++;
            used += sprintf(out + used, "%d", j - i);
            out[used++] = line[i];
            i = j;
        }
        out[used] = '\0';
        free(line);
        line = out;
        len = used;
    }
    return line;
}

int main(void) {
    int n;
    char first[64];
    if (scanf("%d %63s", &n, first) != 2) return 0;
    char* line = line_at(first, n);
    puts(line);
    free(line);
    return 0;
}
