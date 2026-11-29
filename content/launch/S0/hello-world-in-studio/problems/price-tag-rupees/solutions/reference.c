#include <stdio.h>

int main(void) {
    char item[32];
    int p;
    if (scanf("%31s %d", item, &p) != 2) return 0;
    printf("%s: Rs. %d/-\n", item, p);
    return 0;
}
