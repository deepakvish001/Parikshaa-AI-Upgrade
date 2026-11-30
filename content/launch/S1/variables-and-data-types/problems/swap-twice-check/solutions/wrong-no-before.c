#include <stdio.h>

int main(void) {
    int striker, nonStriker;
    if (scanf("%d %d", &striker, &nonStriker) != 2) return 0;
    int temp = striker;          /* swaps before printing the first line */
    striker = nonStriker;
    nonStriker = temp;
    printf("%d %d\n", striker, nonStriker);
    temp = striker;
    striker = nonStriker;
    nonStriker = temp;
    printf("%d %d\n", striker, nonStriker);
    return 0;
}
