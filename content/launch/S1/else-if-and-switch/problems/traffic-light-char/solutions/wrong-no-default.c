#include <stdio.h>

int main(void) {
    char c;
    if (scanf(" %c", &c) != 1) return 0;
    switch (c) {
        case 'R': printf("STOP\n"); break;
        case 'Y': printf("WAIT\n"); break;
        case 'G': printf("GO\n"); break;
        /* no default: any other letter prints nothing */
    }
    return 0;
}
