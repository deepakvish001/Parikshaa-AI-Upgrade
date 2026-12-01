#include <stdio.h>

int main(void) {
    char name[32], coach[8];
    int train;
    if (scanf("%31s %d %7s", name, &train, coach) != 3) return 0;   // the name, the train number and the coach are already read

    /* this runs, but gives a Wrong Answer: find and fix the 3 bugs */
    printf("DEBUG name=%s train=%d coach=%s\n", name, train, coach);
    printf("Passenger: %s\n", name);
    printf("Train: %s\n", coach);
    printf("Coch: %d\n", train);

    return 0;
}
