#include <stdio.h>

int main(void) {
    char name[32];   /* at most 20 letters, plus room for the ending '\0' */
    int age;
    if (scanf("%31s %d", name, &age) != 2) return 0;
    printf("%s is %d years old\n", name, age);
    return 0;
}
