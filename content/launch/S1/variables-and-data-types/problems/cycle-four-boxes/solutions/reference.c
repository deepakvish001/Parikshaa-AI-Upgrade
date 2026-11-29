#include <stdio.h>

int main(void) {
    int shelf1, shelf2, shelf3, shelf4;
    if (scanf("%d %d %d %d", &shelf1, &shelf2, &shelf3, &shelf4) != 4) return 0;
    int temp = shelf4;
    shelf4 = shelf3;
    shelf3 = shelf2;
    shelf2 = shelf1;
    shelf1 = temp;
    printf("%d %d %d %d\n", shelf1, shelf2, shelf3, shelf4);
    return 0;
}
