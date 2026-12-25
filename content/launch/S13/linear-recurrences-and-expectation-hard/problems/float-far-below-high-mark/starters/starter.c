#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 998244353LL

/* up[i], down[i] are the weights at mark i, for i = 1..n-1. Writes answer[s] for s = d..n-1. */
void minutes_until_alarm(int n, int d, const int* up, const int* down, long long* answer) {
    /* TODO: your code here */
    for (int s = d; s < n; s++) answer[s] = 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
