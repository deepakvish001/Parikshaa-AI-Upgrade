#include <stdio.h>

int main(void) {
    int shelf1, shelf2, shelf3, shelf4;
    if (scanf("%d %d %d %d", &shelf1, &shelf2, &shelf3, &shelf4) != 4) return 0;
    shelf4 = shelf3;   // the old shelf4 is lost here: no temp kept it
    shelf3 = shelf2;
    shelf2 = shelf1;
    shelf1 = shelf4;
    printf("%d %d %d %d\n", shelf1, shelf2, shelf3, shelf4);
    return 0;
}
