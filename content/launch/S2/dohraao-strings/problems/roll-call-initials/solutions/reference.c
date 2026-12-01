#include <ctype.h>
#include <stdio.h>
#include <string.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int ch;
    while ((ch = getchar()) != '\n' && ch != EOF) {
    } /* eat the rest of the line with n */
    char line[128];
    for (int i = 0; i < n; i++) {
        if (!fgets(line, sizeof line, stdin)) break;
        char *words[3];
        int k = 0;
        for (char *w = strtok(line, " \r\n"); w && k < 3; w = strtok(NULL, " \r\n")) words[k++] = w;
        /* The last word is the surname; every word before it gives one initial. */
        for (char *p = words[k - 1]; *p; p++) putchar(toupper((unsigned char)*p));
        putchar(' ');
        for (int j = 0; j < k - 1; j++) {
            putchar(toupper((unsigned char)words[j][0]));
            putchar('.');
        }
        putchar('\n');
    }
    return 0;
}
