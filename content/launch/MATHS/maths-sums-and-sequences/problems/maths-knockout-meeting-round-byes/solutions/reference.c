#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the round in which teams a and b meet and writes the byes before it. */
int meet_round(int n, int a, int b, int* byes_out) {
    int x = a - 1, y = b - 1, size = n;
    int number = 1, byes = 0;
    while (x / 2 != y / 2) {
        if (size % 2 == 1 && (x == size - 1 || y == size - 1)) byes++;
        x /= 2;
        y /= 2;
        size = (size + 1) / 2;
        number++;
    }
    *byes_out = byes;
    return number;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, a, b, byes;
        if (scanf("%d %d %d", &n, &a, &b) != 3) return 0;
        int number = meet_round(n, a, b, &byes);
        printf("%d %d\n", number, byes);
    }
    return 0;
}
