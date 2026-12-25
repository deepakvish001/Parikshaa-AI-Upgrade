#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    int open_at; if (scanf("%d", &open_at) != 1) return 0;   // the opening hour is already read
    int close_at; if (scanf("%d", &close_at) != 1) return 0;   // the closing hour is already read

    printf("Open: %d:00 to %d:00\n", open_at, close_at);
    int hours = close_at - open_at;
    printf("Hours: %d\n", hours);
    return 0;
}
