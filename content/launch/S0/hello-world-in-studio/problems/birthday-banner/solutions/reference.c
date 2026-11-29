#include <stdio.h>

int main(void) {
    char name[32];
    int age;
    if (scanf("%31s %d", name, &age) != 2) return 0;
    printf("Happy Birthday, %s!\n", name);
    printf("You are %d today.\n", age);
    return 0;
}
