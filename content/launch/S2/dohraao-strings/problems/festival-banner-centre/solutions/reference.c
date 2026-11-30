#include <stdio.h>
#include <string.h>

/* The stars split as evenly as possible; an odd star goes to the right side. */
void centre_line(const char *line, int w) {
    int pad = w - (int)strlen(line);
    int left = pad / 2;
    int right = pad - left;
    for (int i = 0; i < left; i++) putchar('*');
    fputs(line, stdout);
    for (int i = 0; i < right; i++) putchar('*');
    putchar('\n');
}

int main(void) {
    int w, t;
    char line[256];
    if (scanf("%d %d", &w, &t) != 2) return 0;
    fgets(line, sizeof line, stdin); /* eat the end of the first line */
    for (int k = 0; k < t; k++) {
        if (!fgets(line, sizeof line, stdin)) break;
        line[strcspn(line, "\r\n")] = '\0';
        centre_line(line, w);
    }
    return 0;
}
