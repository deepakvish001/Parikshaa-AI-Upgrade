#include <stdio.h>

int main(void) {
    int total, people, absent;
    if (scanf("%d %d %d", &total, &people, &absent) != 3) return 0;   // the bill, the eaters and the absent members are already read

    /* this runs, but gives a Runtime Error: find and fix the bug */
    int share = total / absent;
    printf("%d\n", share);

    return 0;
}
