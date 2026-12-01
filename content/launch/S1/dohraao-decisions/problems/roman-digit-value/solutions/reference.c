#include <stdio.h>

int main(void) {
    char c;
    if (scanf(" %c", &c) != 1) return 0;
    switch (c) {
        case 'I': printf("1\n"); break;
        case 'V': printf("5\n"); break;
        case 'X': printf("10\n"); break;
        case 'L': printf("50\n"); break;
        case 'C': printf("100\n"); break;
        case 'D': printf("500\n"); break;
        case 'M': printf("1000\n"); break;
        default: printf("INVALID\n");
    }
    return 0;
}
