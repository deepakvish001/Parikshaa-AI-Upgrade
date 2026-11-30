#include <stdio.h>

int main(void) {
    char name[32];
    int f;
    if (scanf("%31s %d", name, &f) != 2) return 0;   // the student's name and the fee are already read

    /* this runs, but gives a Wrong Answer: find and fix the 2 bugs */
    printf("Studnet: %s\n", name);
    printf("Fee: Rs.%d\n", f);

    return 0;
}
