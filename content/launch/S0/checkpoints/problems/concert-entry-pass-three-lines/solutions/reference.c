#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    char name[64];    // the singer's name is already read
    int seat;    // the seat number is already read
    if (scanf("%63s %d", name, &seat) != 2) return 0;

    printf("MUSIC NIGHT\n");
    printf("Singer: %s\n", name);
    printf("Seat: %d\n", seat);
    return 0;
}
