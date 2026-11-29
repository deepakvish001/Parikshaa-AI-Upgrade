#include <stdio.h>

int main(void) {
    char name[32];
    int f;
    if (scanf("%31s %d", name, &f) != 2) return 0;
    printf("Student: %s\n", name);
    printf("Fee: Rs. %d\n", f);
    return 0;
}
