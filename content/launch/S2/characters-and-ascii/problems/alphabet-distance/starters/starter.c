#include <stdio.h>

/* Return how many stops forward the bus goes from stop a to stop b (0 to 25), going round after z. */
int forward_distance(char a, char b) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    for (int k = 0; k < t; k++) {
        char a, b;
        if (scanf(" %c %c", &a, &b) != 2) return 0;
        printf("%d\n", forward_distance(a, b));
    }
    return 0;
}
