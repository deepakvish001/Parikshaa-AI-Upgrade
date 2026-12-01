#include <stdio.h>
#include <stdlib.h>

typedef struct {
    /* TODO: your fields here */
    int size;
} RotiPlate;

/* Put c rotis with x grams of ghee each on top of the plate. */
void plate_push(RotiPlate *p, long long x, int c) {
    /* TODO: your code here */
}

/* Pour v grams on each of the bottom k rotis (on every roti if there are fewer than k). */
void plate_pour(RotiPlate *p, long long k, long long v) {
    /* TODO: your code here */
}

/* Take the top roti off and return its ghee, or -1 if the plate is empty. Ghee can pass 2^31. */
long long plate_serve(RotiPlate *p) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
