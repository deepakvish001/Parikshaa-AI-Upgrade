#include <stdio.h>
#include <string.h>

/* Return how many of the 26 letters a to z do NOT appear in line.
   A capital and its small letter are the same letter. Skip everything that is not a letter. */
int count_missing(const char *line) {
    /* TODO: your code here */
    return -1;
}

int main(void) {
    static char line[100010];
    if (!fgets(line, sizeof line, stdin)) return 0;
    line[strcspn(line, "\r\n")] = '\0';
    int missing = count_missing(line);
    if (missing == 0) printf("YES\n");
    else printf("%d\n", missing);
    return 0;
}
