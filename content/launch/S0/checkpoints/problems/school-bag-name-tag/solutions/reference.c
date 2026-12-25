#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    int cls; if (scanf("%d", &cls) != 1) return 0;   // the class number is already read
    char sec[32]; if (scanf("%31s", sec) != 1) return 0;   // the section letter is already read
    int roll; if (scanf("%d", &roll) != 1) return 0;   // the roll number is already read

    printf("%d-%s/%d\n", cls, sec, roll);
    printf("Class %d, Section %s, Roll %d\n", cls, sec, roll);
    return 0;
}
