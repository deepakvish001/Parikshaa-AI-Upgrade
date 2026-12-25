#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int find_root(int* root, int x) {
    while (root[x] != x) {
        root[x] = root[root[x]];
        x = root[x];
    }
    return x;
}

/* link i goes from from[i] to to[i]. Returns the position of the link to remove. */
int extra_link(int n, const int* from, const int* to) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
