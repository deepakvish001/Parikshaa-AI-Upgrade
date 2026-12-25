#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Call c has the users users[start[c]] .. users[start[c + 1] - 1]. Writes host[c] and delay[c]. */
void relay_spots(int n, const int* parent, const int* weight, int q, const int* start, const int* users, int* host, long long* delay) {
    /* TODO: your code here */
    for (int c = 0; c < q; c++) {
        host[c] = 0;
        delay[c] = 0;
    }
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
