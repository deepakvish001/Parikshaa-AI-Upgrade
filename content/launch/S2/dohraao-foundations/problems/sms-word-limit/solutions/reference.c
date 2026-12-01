#include <stdio.h>
#include <string.h>

#define LIMIT 160

static char line[500005];

/* Greedy over the words of one line: a word that does not fit (with its joining space) starts a new part. */
int count_parts(const char *s) {
    int parts = 0, length = 0, i = 0, n = (int)strlen(s);
    while (i < n) {
        while (i < n && s[i] == ' ') i++;
        if (i >= n) break;
        int w = 0;
        while (i < n && s[i] != ' ') {
            w++;
            i++;
        }
        if (parts == 0) {
            parts = 1;
            length = w;
        } else if (length + 1 + w <= LIMIT) {
            length += 1 + w;
        } else {
            parts++;
            length = w;
        }
    }
    return parts;
}

int main(void) {
    int t;
    if (!fgets(line, sizeof line, stdin)) return 0;
    sscanf(line, "%d", &t);
    while (t--) {
        if (!fgets(line, sizeof line, stdin)) break;
        int n = (int)strlen(line);
        while (n > 0 && (line[n - 1] == '\n' || line[n - 1] == '\r')) line[--n] = '\0';
        printf("%d\n", count_parts(line));
    }
    return 0;
}
