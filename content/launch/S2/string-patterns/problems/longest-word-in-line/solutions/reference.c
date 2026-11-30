#include <stdio.h>
#include <string.h>

/* Find the first longest word: its start goes into *start, and the length is returned.
   A word runs from a letter that starts it up to the next space or the end. */
int longest_word(const char *line, int *start) {
    int best_len = 0, i = 0;
    *start = 0;
    while (line[i] != '\0') {
        if (line[i] == ' ') { i++; continue; }
        int j = i;
        while (line[j] != '\0' && line[j] != ' ') j++;
        if (j - i > best_len) { best_len = j - i; *start = i; }
        i = j;
    }
    return best_len;
}

int main(void) {
    static char line[100010];
    if (!fgets(line, sizeof line, stdin)) return 0;
    line[strcspn(line, "\r\n")] = '\0';
    int start;
    int len = longest_word(line, &start);
    printf("%.*s %d\n", len, line + start, len);
    return 0;
}
