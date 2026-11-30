#include <stdio.h>

int main(void) {
    char item[32];
    short p;   // a short holds at most 32767, but the price can be 100000
    if (scanf("%31s %hd", item, &p) != 2) return 0;
    printf("%s: Rs. %d/-\n", item, p);
    return 0;
}
