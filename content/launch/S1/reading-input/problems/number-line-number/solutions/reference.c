#include <stdio.h>
#include <string.h>

int main(void) {
    char buf[64];
    char name[64];   /* 40 characters + the newline + the closing '\0', with room to spare */
    int r, n;
    /* Read every line as a line, then take the number out of it with sscanf. */
    if (fgets(buf, sizeof buf, stdin) == NULL) return 0;
    sscanf(buf, "%d", &r);
    if (fgets(name, sizeof name, stdin) == NULL) return 0;
    name[strcspn(name, "\r\n")] = '\0';   /* fgets keeps the newline: cut it off */
    if (fgets(buf, sizeof buf, stdin) == NULL) return 0;
    sscanf(buf, "%d", &n);
    printf("Room %d: %s for %d nights\n", r, name, n);
    return 0;
}
