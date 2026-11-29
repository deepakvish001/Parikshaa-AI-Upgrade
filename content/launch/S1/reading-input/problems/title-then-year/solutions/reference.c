#include <stdio.h>
#include <string.h>

int main(void) {
    char title[64];   /* 60 characters + the newline + the closing '\0', with room to spare */
    int year;
    if (fgets(title, sizeof title, stdin) == NULL) return 0;
    title[strcspn(title, "\r\n")] = '\0';   /* fgets keeps the newline: cut it off */
    if (scanf("%d", &year) != 1) return 0;
    printf("%s (%d)\n", title, year);
    return 0;
}
