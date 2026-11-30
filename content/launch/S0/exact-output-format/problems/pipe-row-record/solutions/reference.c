#include <stdio.h>

int main(void) {
    int roll, marks;
    char name[32];
    if (scanf("%d %31s %d", &roll, name, &marks) != 3) return 0;
    printf("| Roll | Name | Marks |\n");
    printf("| %d | %s | %d |\n", roll, name, marks);
    return 0;
}
