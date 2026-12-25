#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* A jeep starts at (x, y) and has count legs: t[i] seconds with velocity (vx[i], vy[i]). */
typedef struct {
    long long x, y;
    int count;
    long long t[30005], vx[30005], vy[30005];
} Jeep;

/* Return the total time during which the two jeeps are within reach of each other. */
double talk_time(long long reach, const Jeep* a, const Jeep* b) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
