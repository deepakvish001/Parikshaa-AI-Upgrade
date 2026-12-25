#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_protein(const void* a, const void* b) {
    const int* p = (const int*)a;
    const int* q = (const int*)b;
    if (p[0] != q[0]) return p[0] - q[0];
    return p[1] - q[1];
}

/* grains[i] = {protein, price}, days[j] = {L, R, s}. Write out[j] = {p, d}, with d = 0 when no mix fits. */
void cheapest_mix(int n, int grains[][2], int q, int days[][3], long long out[][2]) {
    /* TODO: your code here */
    for (int j = 0; j < q; j++) out[j][0] = out[j][1] = 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
