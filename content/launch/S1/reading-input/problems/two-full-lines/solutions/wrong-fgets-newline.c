#include <stdio.h>

int main(void) {
    char first[128], second[128];
    if (fgets(first, sizeof first, stdin) == NULL) return 0;
    if (fgets(second, sizeof second, stdin) == NULL) return 0;
    printf("%s\n%s\n", second, first);   /* each string still ends with its own newline: a blank line appears */
    return 0;
}
