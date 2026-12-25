#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Arrays are 1-based (places 0 and 1 are not used). The shares of the lane to v are
   share[first[v]], ..., share[first[v + 1] - 1]. Write the m numbers to answers. */
void best_harvest(int n, int m, const int* parent, const int* toll, const int* first, const int* share,
                  long long* answers) {
    /* TODO: your code here */
    for (int k = 0; k < m; k++) answers[k] = 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
