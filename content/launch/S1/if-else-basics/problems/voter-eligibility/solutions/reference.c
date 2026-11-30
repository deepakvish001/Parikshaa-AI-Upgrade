#include <stdio.h>

int main(void) {
    int age;
    if (scanf("%d", &age) != 1) return 0;
    if (age >= 18) {             /* "18 or more" means >= */
        printf("Can vote\n");
    } else {
        printf("Cannot vote yet\n");
    }
    return 0;
}
