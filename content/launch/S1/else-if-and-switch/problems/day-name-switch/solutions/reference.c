#include <stdio.h>

int main(void) {
    int d;
    if (scanf("%d", &d) != 1) return 0;
    /* each case prints its own name, and break stops the switch right there */
    switch (d) {
        case 1: printf("Monday\n"); break;
        case 2: printf("Tuesday\n"); break;
        case 3: printf("Wednesday\n"); break;
        case 4: printf("Thursday\n"); break;
        case 5: printf("Friday\n"); break;
        case 6: printf("Saturday\n"); break;
        case 7: printf("Sunday\n"); break;
        default: printf("INVALID\n");
    }
    return 0;
}
