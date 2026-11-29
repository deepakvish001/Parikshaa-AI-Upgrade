#include <stdio.h>
#include <string.h>

int main(void) {
    char buf[64];
    char name[64];      /* 40 characters + the newline + the closing '\0', with room to spare */
    char village[32];   /* 20 letters + the closing '\0', with room to spare */
    int f;
    long long c;        /* up to 10^12: needs 64 bits, read and printed with %lld */
    /* Read every line as a line, then take the numbers out of it with sscanf. */
    if (fgets(buf, sizeof buf, stdin) == NULL) return 0;
    if (sscanf(buf, "%d %lld", &f, &c) != 2) return 0;
    if (fgets(name, sizeof name, stdin) == NULL) return 0;
    name[strcspn(name, "\r\n")] = '\0';   /* fgets keeps the newline: cut it off */
    if (scanf("%31s", village) != 1) return 0;
    printf("Card %lld\n", c);
    printf("Head: %s, %s\n", name, village);
    printf("Members: %d\n", f);
    return 0;
}
