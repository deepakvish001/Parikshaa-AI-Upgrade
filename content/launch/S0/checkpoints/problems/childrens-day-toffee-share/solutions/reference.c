#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    int t; if (scanf("%d", &t) != 1) return 0;   // the number of toffees is already read
    int s; if (scanf("%d", &s) != 1) return 0;   // the number of students is already read

    int each = t / s;
    int left = t - each * s;
    printf("Each: %d\n", each);
    printf("Left: %d\n", left);
    return 0;
}
