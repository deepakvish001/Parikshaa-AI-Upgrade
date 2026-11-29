#include <stdio.h>
#include <string.h>

int main(void) {
    char name[64];
    int age;
    if (fgets(name, sizeof name, stdin) == NULL) return 0;
    name[strcspn(name, "\r\n")] = '\0';   /* fgets keeps the newline: cut it off */
    if (scanf("%d", &age) != 1) return 0;
    printf("%s will be %d next year.\n", name, age + 1);
    return 0;
}
