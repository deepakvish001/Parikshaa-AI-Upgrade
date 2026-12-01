#include <stdio.h>

int main(void) {
    char name[64];
    int age;
    if (fgets(name, sizeof name, stdin) == NULL) return 0;   /* the newline stays inside name */
    if (scanf("%d", &age) != 1) return 0;
    printf("%s will be %d next year.\n", name, age + 1);
    return 0;
}
