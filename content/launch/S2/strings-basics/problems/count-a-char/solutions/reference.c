#include <stdio.h>
#include <string.h>

/* Walk every index of the text. Capital and small letters are different characters. */
int count_char(const char *text, char c) {
    int count = 0;
    int n = (int)strlen(text);
    for (int i = 0; i < n; i++) {
        if (text[i] == c) count++;
    }
    return count;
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
