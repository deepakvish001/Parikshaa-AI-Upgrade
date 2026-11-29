#include <stdio.h>
#include <string.h>

int main(void) {
    char name[64];
    int r = 0, n = 0;
    if (scanf("%d", &r) != 1) return 0;          /* leaves the newline of line 1 behind */
    if (fgets(name, sizeof name, stdin) == NULL) return 0;   /* reads only that newline */
    name[strcspn(name, "\r\n")] = '\0';          /* name is now "" */
    scanf("%d", &n);                              /* meets the name, fails, n stays 0 */
    printf("Room %d: %s for %d nights\n", r, name, n);
    return 0;
}
