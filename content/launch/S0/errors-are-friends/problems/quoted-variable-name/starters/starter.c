#include <stdio.h>

int main(void) {
    char name[32];
    if (scanf("%31s", name) != 1) return 0;   // the student's name is already read

    // this runs, but gives a Wrong Answer: find and fix the bug
    printf("Welcome, %s!\n", "name");

    return 0;
}
