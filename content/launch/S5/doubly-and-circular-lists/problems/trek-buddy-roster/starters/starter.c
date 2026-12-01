#include <stdio.h>
#include <string.h>

/* The original cards are nodes 1..n (val[p], nxt[p], bud[p]; 0 = none). The arrays have
   room for 2n + 1 nodes. Fill a deep copy as nodes n+1..2n: the k-th card of the list
   (k = 0 for the head) becomes node n + 1 + k, and every arrow of the copy points into the copy. */
#define MAXN 25005
static int val[2 * MAXN], nxt[2 * MAXN], bud[2 * MAXN];

void copy_roster(int n, int head) {
    /* TODO: your code here */
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
