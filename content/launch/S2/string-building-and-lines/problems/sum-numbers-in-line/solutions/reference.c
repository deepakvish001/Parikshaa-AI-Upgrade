#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static char line[1 << 20];

/* A word is a number only if every character is a digit: "a12" and "12b" are not. */
int is_number(const char *w) {
    for (int i = 0; w[i]; i++) {
        if (w[i] < '0' || w[i] > '9') return 0;
    }
    return 1;
}

long long line_total(char *s) {
    long long total = 0;
    for (char *w = strtok(s, " "); w != NULL; w = strtok(NULL, " ")) {
        if (is_number(w)) total += strtoll(w, NULL, 10);
    }
    return total;
}

int main(void) {
    if (!fgets(line, sizeof line, stdin)) return 0;
    int t;
    sscanf(line, "%d", &t);
    for (int k = 0; k < t; k++) {
        if (!fgets(line, sizeof line, stdin)) break;
        line[strcspn(line, "\r\n")] = '\0';
        printf("%lld\n", line_total(line));
    }
    return 0;
}
