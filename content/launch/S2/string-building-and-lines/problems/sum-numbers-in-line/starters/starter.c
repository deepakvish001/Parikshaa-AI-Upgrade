#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static char line[1 << 20];

/* s is one whole line of words separated by single spaces, like "room b12 has 4 beds".
   Return the sum of the words that are numbers (every character a digit). "b12" and
   "12b" are words, not numbers. A line with no numbers gives 0.
   Tip: strtok(s, " ") gives the words one by one; strtoll(w, NULL, 10) reads a number. */
long long line_total(char *s) {
    /* TODO: your code here */
    return -1;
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
