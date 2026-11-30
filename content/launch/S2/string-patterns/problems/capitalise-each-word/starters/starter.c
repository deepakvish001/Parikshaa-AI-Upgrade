#include <stdio.h>
#include <string.h>
#include <ctype.h>

/* Change line in place: make the first letter of every word a capital. Words are separated
   by exactly one space; everything else stays as it is. */
void capitalise_words(char *line) {
    /* TODO: your code here */
}

int main(void) {
    static char line[100010];
    if (!fgets(line, sizeof line, stdin)) return 0;
    line[strcspn(line, "\r\n")] = '\0';
    capitalise_words(line);
    printf("%s\n", line);
    return 0;
}
