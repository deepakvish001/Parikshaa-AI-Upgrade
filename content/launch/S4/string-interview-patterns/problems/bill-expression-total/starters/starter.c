#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long evaluate(const char *s) {
    /* TODO: return the value of the bill line s (numbers, + - *, spaces; * before + and -). */
    (void)s;
    return 0;
}

int main(void) {
    static char line[600100];
    if (!fgets(line, sizeof line, stdin)) return 0;
    int t = atoi(line);
    for (int k = 0; k < t; k++) {
        if (!fgets(line, sizeof line, stdin)) line[0] = '\0';   /* the whole line: it can contain spaces */
        printf("%lld\n", evaluate(line));
    }
    return 0;
}
