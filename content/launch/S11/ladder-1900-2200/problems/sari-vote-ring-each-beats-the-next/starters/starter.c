#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* beat[i][j] == '1' means sari i+1 beat sari j+1. Write the ring (1-based) and return 1, or return 0. */
int winning_ring(int n, char** beat, int* ring) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char** beat = (char**)malloc(sizeof(char*) * n);
    for (int i = 0; i < n; i++) {
        beat[i] = (char*)malloc(n + 1);
        scanf("%s", beat[i]);
    }
    /* solve and print */
    return 0;
}
