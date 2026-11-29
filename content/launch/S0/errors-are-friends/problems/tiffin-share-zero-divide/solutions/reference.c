#include <stdio.h>

int main(void) {
    int total, people, absent;
    if (scanf("%d %d %d", &total, &people, &absent) != 3) return 0;
    int share = total / people;
    printf("%d\n", share);
    return 0;
}
