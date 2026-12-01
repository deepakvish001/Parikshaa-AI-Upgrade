#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* One pass with a running term: total holds the closed terms, term is the term being built,
   with its sign. * multiplies the term; + or - closes it and starts a new one. */
static long long evaluate(const char *s) {
    long long total = 0, term = 0;
    char op = '+';
    for (size_t i = 0; s[i] && s[i] != '\n' && s[i] != '\r';) {
        char c = s[i];
        if (c == ' ') {
            i++;
        } else if (c >= '0' && c <= '9') {
            long long x = 0;
            while (s[i] >= '0' && s[i] <= '9') {
                x = x * 10 + (s[i] - '0');
                i++;
            }
            if (op == '*') {
                term = term * x;
            } else {
                total += term;
                term = (op == '+') ? x : -x;
            }
        } else {
            op = c;
            i++;
        }
    }
    return total + term;
}

int main(void) {
    static char line[600100];
    if (!fgets(line, sizeof line, stdin)) return 0;
    int t = atoi(line);
    char *out = malloc((size_t)t * 24 + 1);
    size_t len = 0;
    for (int k = 0; k < t; k++) {
        if (!fgets(line, sizeof line, stdin)) line[0] = '\0';   /* the whole line: it can contain spaces */
        len += (size_t)sprintf(out + len, "%lld\n", evaluate(line));
    }
    fwrite(out, 1, len, stdout);
    free(out);
    return 0;
}
