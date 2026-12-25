#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL
static long long choose[45][45];

static void ways(int places, const int* left, long long* f) {
    for (int i = 0; i <= places; i++) f[i] = i == 0;
    for (int d = 0; d < 10; d++) {
        for (int have = places; have > 0; have--) {
            long long total = f[have];
            int top = left[d] < have ? left[d] : have;
            for (int j = 1; j <= top; j++) total = (total + f[have - j] * choose[have][j]) % MOD;
            f[have] = total;
        }
    }
}

/* n is N as a string, stock has 10 values. Returns the count modulo 1000000007. */
long long count_settable(const char* n, const int* stock) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
