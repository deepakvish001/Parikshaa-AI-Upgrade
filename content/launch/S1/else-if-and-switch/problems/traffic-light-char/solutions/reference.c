#include <stdio.h>

int main(void) {
    char c;
    if (scanf(" %c", &c) != 1) return 0;
    /* 'R' and 'r' are different chars: only the 3 capital letters have a case */
    switch (c) {
        case 'R': printf("STOP\n"); break;
        case 'Y': printf("WAIT\n"); break;
        case 'G': printf("GO\n"); break;
        default: printf("INVALID\n");
    }
    return 0;
}
