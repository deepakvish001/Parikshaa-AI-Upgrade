#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    int total; if (scanf("%d", &total) != 1) return 0;   // the class list count is already read
    int boys; if (scanf("%d", &boys) != 1) return 0;   // the absent boys is already read
    int girls; if (scanf("%d", &girls) != 1) return 0;   // the absent girls is already read

    int present = total - boys - girls;
    printf("Present: %d\n", present);
    return 0;
}
