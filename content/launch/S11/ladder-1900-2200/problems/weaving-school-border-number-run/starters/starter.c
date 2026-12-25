#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int* len_at;
static char* seen;
static int best;

static void add_number(int x) {
    if (seen[x]) return;
    seen[x] = 1;
    int left = len_at[x - 1], right = len_at[x + 1], joined = left + right + 1;
    len_at[x] = len_at[x - left] = len_at[x + right] = joined;
    if (joined > best) best = joined;
}

/* parent[i] and design[i] are for weaver i, 1..n. Writes the n answers into answer[0..n-1]. */
void longest_runs(int n, const int* parent, const int* design, int* answer) {
    /* TODO: your code here */
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
