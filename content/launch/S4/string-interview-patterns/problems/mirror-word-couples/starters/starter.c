#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    static char line[1024];
    if (!fgets(line, sizeof line, stdin)) return 0;
    int n = atoi(line);
    char (*words)[201] = malloc(sizeof(*words) * (size_t)n);
    /* 1 word per line; a blank line is the empty word (so read lines, not tokens) */
    for (int i = 0; i < n; i++) {
        int len = 0;
        if (fgets(line, sizeof line, stdin)) {
            len = (int)strlen(line);
            while (len > 0 && (line[len - 1] == '\n' || line[len - 1] == '\r')) len--;
        }
        memcpy(words[i], line, (size_t)len);
        words[i][len] = '\0';
    }
    long long total = 0;
    /* TODO: count the ordered pairs (i, j), i != j, for which words[i] + words[j] reads the same backwards */
    printf("%lld\n", total);
    free(words);
    return 0;
}
