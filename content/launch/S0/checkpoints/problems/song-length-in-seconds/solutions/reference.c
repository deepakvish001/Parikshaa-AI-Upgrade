#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    int m;    // the minutes are already read
    int s;    // the seconds are already read
    if (scanf("%d %d", &m, &s) != 2) return 0;

    int total = m * 60 + s;
    printf("%d min %d sec = %d sec\n", m, s, total);
    return 0;
}
