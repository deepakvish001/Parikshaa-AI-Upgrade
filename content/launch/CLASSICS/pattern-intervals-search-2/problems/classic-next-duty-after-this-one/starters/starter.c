#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_start(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}

/* Writes the next duty of every duty into answer. */
void next_duty(int n, const int* starts, const int* ends, int* answer) {
    /* TODO: your code here */
    for (int i = 0; i < n; i++) answer[i] = 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
