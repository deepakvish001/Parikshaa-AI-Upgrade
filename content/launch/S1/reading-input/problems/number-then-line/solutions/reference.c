#include <stdio.h>
#include <string.h>

int main(void) {
    int shelf;
    char title[128];   /* up to 80 characters, the newline and the ending '\0' */
    if (scanf("%d ", &shelf) != 1) return 0;   /* the space after %d skips the newline, like ws in C++ */
    if (fgets(title, sizeof title, stdin) == NULL) return 0;
    title[strcspn(title, "\n")] = '\0';        /* fgets keeps the newline: cut it off */
    printf("Shelf %d: %s\n", shelf, title);
    return 0;
}
