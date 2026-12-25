#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    int morning; if (scanf("%d", &morning) != 1) return 0;   // the morning reading is already read
    int noon; if (scanf("%d", &noon) != 1) return 0;   // the noon reading is already read

    // this shows a wrong line: find and fix the bug
    int rise = morning - noon;
    printf("Rise: %d degrees\n", rise);
    return 0;
}
