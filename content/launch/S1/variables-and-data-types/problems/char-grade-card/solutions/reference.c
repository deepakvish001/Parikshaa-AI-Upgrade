#include <stdio.h>

int main(void) {
    char name[32];
    char grade;
    if (scanf("%31s %c", name, &grade) != 2) return 0;
    printf("%s got grade %c\n", name, grade);
    return 0;
}
