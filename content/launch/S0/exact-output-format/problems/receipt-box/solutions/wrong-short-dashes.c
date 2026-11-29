#include <stdio.h>

int main(void) {
    char item[32];
    int p;
    if (scanf("%31s %d", item, &p) != 2) return 0;
    printf("+----------------+\n");
    printf("| Chai Stall     |\n");
    printf("+---------------+\n");   // retyped by hand with 15 dashes instead of 16
    printf("Item:\t%s\n", item);
    printf("Total:\tRs. %d/-\n", p);
    printf("\"Thank you, visit again!\"\n");
    return 0;
}
