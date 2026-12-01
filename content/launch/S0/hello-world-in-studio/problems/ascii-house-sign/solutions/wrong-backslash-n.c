#include <stdio.h>

int main(void) {
    int h;
    if (scanf("%d", &h) != 1) return 0;
    printf("   /\\n");   /* one backslash too few: prints \n as text and no new line */
    printf("  /  \\\n");
    printf(" /    \\\n");
    printf("/______\\\n");
    printf("| %d  |\n", h);
    printf("|______|\n");
    return 0;
}
