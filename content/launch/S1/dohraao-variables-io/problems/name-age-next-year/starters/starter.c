#include <stdio.h>
#include <string.h>

int main(void) {
    char name[64];   /* 50 characters + the newline + the closing '\0', with room to spare */
    int age;
    if (fgets(name, sizeof name, stdin) == NULL) return 0;
    name[strcspn(name, "\r\n")] = '\0';           /* line 1: the full name is already read, newline cut off */
    if (scanf("%d", &age) != 1) return 0;          /* line 2: the age now is already read */

    /* yahan likho: print the line <name> will be <age + 1> next year. */

    return 0;
}
