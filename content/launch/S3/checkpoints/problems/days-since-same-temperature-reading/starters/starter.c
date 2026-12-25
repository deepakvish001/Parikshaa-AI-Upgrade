#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int value;
    int day;
} Reading;

static int by_value(const void* x, const void* y) {
    const Reading* a = x;
    const Reading* b = y;
    if (a->value != b->value) return a->value < b->value ? -1 : 1;
    return a->day - b->day;
}

void days_since(int n, const int* temp, int* answer) {
    /* TODO: your code here */
    for (int i = 0; i < n; i++) answer[i] = -1;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
