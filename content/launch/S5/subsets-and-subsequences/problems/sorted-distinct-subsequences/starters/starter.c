#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Room for every subsequence, repeats included: at most 2^14 - 1 = 16383 words of at most 14 letters. */
static char words[16384][16];
static int total = 0;
static char s[16], cur[16];
static int n, curLen = 0;

/* Letters 0 .. i - 1 of s are decided and cur[0 .. curLen - 1] holds the taken ones, in order.
   Skip s[i], then take it. At i == n, copy cur into words (but not the empty word).
   Sort words afterwards and print each different word once. */
void collect_subsequences(int i) {
    /* TODO: your code here */
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
