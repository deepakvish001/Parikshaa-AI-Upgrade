#include <stdio.h>

int main(void) {
    int b;
    if (scanf("%d", &b) != 1) return 0;
    printf("Bus %d is leaving now.\n", b);
    return 0;
}
