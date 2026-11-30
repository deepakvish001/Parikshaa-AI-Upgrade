#include <stdio.h>

int main(void) {
    char title[64];
    int year = 0;
    if (fgets(title, sizeof title, stdin) == NULL) return 0;   /* the newline stays inside title */
    if (scanf("%d", &year) != 1) return 0;
    printf("%s (%d)\n", title, year);   /* prints the title, a line break, then " (year)" */
    return 0;
}
