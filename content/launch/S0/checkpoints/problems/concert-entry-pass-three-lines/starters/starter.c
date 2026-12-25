#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    char name[64];    // the singer's name is already read
    int seat;    // the seat number is already read
    if (scanf("%63s %d", name, &seat) != 2) return 0;

    // your code here: print the 3 lines of the pass
    return 0;
}
