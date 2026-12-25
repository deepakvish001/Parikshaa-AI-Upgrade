#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the points from k back to point 1 into path and returns how many there are. */
int valve_path(int k, int* path) {
    int length = 0;
    while (k >= 1) {
        path[length++] = k;
        k /= 2;
    }
    return length;
}

int main(void) {
    int k, path[64];
    if (scanf("%d", &k) != 1) return 0;
    int length = valve_path(k, path);
    for (int i = 0; i < length; i++) printf("%d ", path[i]);
    printf("\n");
    return 0;
}
