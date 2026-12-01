#include <stdio.h>

int main(void) {
    int striker, nonStriker;
    if (scanf("%d %d", &striker, &nonStriker) != 2) return 0;
    printf("%d %d\n", striker, nonStriker);
    int temp = striker;
    striker = nonStriker;
    nonStriker = temp;
    printf("%d %d\n", striker, nonStriker);
    temp = striker;
    striker = nonStriker;
    nonStriker = temp;
    printf("%d %d\n", striker, nonStriker);
    return 0;
}
