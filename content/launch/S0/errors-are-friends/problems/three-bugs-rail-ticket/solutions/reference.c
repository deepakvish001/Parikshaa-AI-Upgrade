#include <stdio.h>

int main(void) {
    char name[32], coach[8];
    int train;
    if (scanf("%31s %d %7s", name, &train, coach) != 3) return 0;
    printf("Passenger: %s\n", name);
    printf("Train: %d\n", train);
    printf("Coach: %s\n", coach);
    return 0;
}
