#include <stdio.h>

int main(void) {
    char name[32];
    int age;
    if (scanf("%31s %d", name, &age) != 2) return 0;
    printf("Happy Birthday, %s!\n", name);
    printf("You are %d years today.\n", age);   // adds the word "years", which the banner does not have
    return 0;
}
