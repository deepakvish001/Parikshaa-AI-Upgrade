#include <stdio.h>
#include <string.h>

/* Return how many times the character c appears in text (case-sensitive). */
int count_char(const char *text, char c) {
    /* TODO: your code here */
    return -1;
}

static char text[200010];

int main(void) {
    if (!fgets(text, sizeof text, stdin)) return 0;
    int n = (int)strlen(text);
    while (n > 0 && (text[n - 1] == '\n' || text[n - 1] == '\r')) text[--n] = '\0';
    char c;
    if (scanf(" %c", &c) != 1) return 0;
    printf("%d\n", count_char(text, c));
    return 0;
}
