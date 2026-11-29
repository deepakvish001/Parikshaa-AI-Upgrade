#include <stdio.h>
#include <string.h>

/* Return the number of words in line. Words are separated by one or more spaces,
   and the line can start or end with spaces. */
int count_words(const char *line) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    static char line[100010];
    if (!fgets(line, sizeof line, stdin)) return 0;
    line[strcspn(line, "\r\n")] = '\0';
    printf("%d\n", count_words(line));
    return 0;
}
