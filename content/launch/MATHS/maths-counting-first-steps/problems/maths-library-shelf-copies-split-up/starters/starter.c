#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL

long long power(long long b, long long e) {
    long long r = 1;
    while (e > 0) {
        if (e & 1) r = r * b % MOD;
        b = b * b % MOD;
        e >>= 1;
    }
    return r;
}

/* Writes into answer[i] the number of rows where the copies of title i are not together. */
void split_rows(int k, const int* c, long long* answer) {
    /* TODO: your code here */
    for (int i = 0; i < k; i++) answer[i] = 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
