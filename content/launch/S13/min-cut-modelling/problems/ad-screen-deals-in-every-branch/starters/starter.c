#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* parent[i] and cost[i] for i = 1..n (parent[1] = 0); deal i is v[i], u[i], p[i], i = 1..m. Fills best[1..n]. */
void best_branches(int n, const int* parent, const int* cost, int m, const int* v, const int* u, const int* p,
                   long long* best) {
    /* TODO: your code here */
    for (int i = 0; i <= n; i++) best[i] = 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
