#include <stdio.h>
#include <string.h>

int main(void) {
    char name[64];   /* 40 characters + the newline + the closing '\0', with room to spare */
    int m1, m2, m3;
    if (fgets(name, sizeof name, stdin) == NULL) return 0;
    name[strcspn(name, "\r\n")] = '\0';   /* fgets keeps the newline: cut it off */
    if (scanf("%d %d %d", &m1, &m2, &m3) != 3) return 0;
    printf("%s: total %d\n", name, m1 + m2 + m3);
    return 0;
}
