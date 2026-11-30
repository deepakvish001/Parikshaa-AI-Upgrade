#include <stdio.h>

int main(void) {
    int seat1, seat2, seat3;
    if (scanf("%d %d %d", &seat1, &seat2, &seat3) != 3) return 0;
    int temp = seat1;
    seat1 = seat2;
    seat2 = seat3;
    seat3 = temp;
    printf("%d %d %d\n", seat1, seat2, seat3);
    return 0;
}
