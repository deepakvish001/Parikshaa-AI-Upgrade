#include <stdio.h>
#include <string.h>

int main(void) {
    char address[128];   /* up to 100 characters, the newline and the ending '\0' */
    if (fgets(address, sizeof address, stdin) == NULL) return 0;
    address[strcspn(address, "\n")] = '\0';   /* fgets keeps the newline: cut it off */
    printf("Deliver to: %s\n", address);
    return 0;
}
