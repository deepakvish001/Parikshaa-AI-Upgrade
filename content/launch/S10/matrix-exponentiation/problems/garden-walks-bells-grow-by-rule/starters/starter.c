#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define P 1000000007LL

static long long len[62][6];
static long long blocks[62][6][20][20];

/* gates[k][i][j] is 1 for a path i+1 -> j+1 of kind k. Writes one count per query into out. */
void bell_walks(int m, int s, char words[][8], long long gates[][20][20], int q, const long long* lengths,
                const int* ends, long long* out) {
    /* TODO: your code here */
    for (int i = 0; i < q; i++) out[i] = 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
