#include <stdio.h>
#include <string.h>

int main(void) {
    char first[128], second[128];
    if (fgets(first, sizeof first, stdin) == NULL) return 0;
    if (fgets(second, sizeof second, stdin) == NULL) return 0;
    first[strcspn(first, "\n")] = '\0';     /* fgets keeps the newline: remove it */
    second[strcspn(second, "\n")] = '\0';
    printf("%s\n%s\n", second, first);
    return 0;
}
