#include <stdio.h>

int main(void) {
    int a;
    if (scanf("%d", &a) != 1) return 0;   // the patient's age is already read

    /* this runs, but gives a Wrong Answer: find and fix the bug */
    printf("Enter your age:\n");
    printf("Age: %d\n", a);

    return 0;
}
