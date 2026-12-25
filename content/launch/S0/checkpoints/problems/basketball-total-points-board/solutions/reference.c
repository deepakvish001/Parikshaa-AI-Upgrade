#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    int near;    // near baskets (2 points each) are already read
    int far;    // far baskets (3 points each) are already read
    int free_throws;    // free throws (1 point each) are already read
    if (scanf("%d %d %d", &near, &far, &free_throws) != 3) return 0;

    int total = 2 * near + 3 * far + free_throws;
    printf("Points: %d\n", total);
    return 0;
}
