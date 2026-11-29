#include <stdio.h>

int main(void) {
    int b;
    if (scanf("%d", &b) != 1) return 0;   // the bus number is already read

    // this runs, but gives a Wrong Answer: find and fix the bug
    printf("Bus %d is leaving now.\n", 47);

    return 0;
}
