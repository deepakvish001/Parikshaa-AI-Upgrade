#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    int h; if (scanf("%d", &h) != 1) return 0;   // the hours is already read
    int m; if (scanf("%d", &m) != 1) return 0;   // the minutes is already read

    int total = h * 60 + m;
    printf("Rain: %d minutes\n", total);
    return 0;
}
