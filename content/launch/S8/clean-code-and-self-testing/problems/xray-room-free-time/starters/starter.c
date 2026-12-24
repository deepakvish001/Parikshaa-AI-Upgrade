#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int l, r;
} Booking;

static int byStart(const void* a, const void* b) {
    int x = ((const Booking*)a)->l, y = ((const Booking*)b)->l;
    return (x > y) - (x < y);
}

/* Writes the total free and the longest free minutes. */
void free_time(int n, int start, int end, Booking* bookings, int* total, int* longest) {
    /* TODO: your code here */
    *total = 0;
    *longest = 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
