#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* bytes holds n values 0..255. Returns the number of characters, or -1. */
int count_characters(int n, const int* bytes) {
    int need = 0, chars = 0;
    for (int i = 0; i < n; i++) {
        int b = bytes[i];
        if (need > 0) {
            if ((b >> 6) != 2) return -1;
            need--;
        } else {
            if ((b >> 7) == 0) need = 0;
            else if ((b >> 5) == 6) need = 1;
            else if ((b >> 4) == 14) need = 2;
            else if ((b >> 3) == 30) need = 3;
            else return -1;
            chars++;
        }
    }
    return need == 0 ? chars : -1;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* bytes = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &bytes[i]);
    printf("%d\n", count_characters(n, bytes));
    free(bytes);
    return 0;
}
