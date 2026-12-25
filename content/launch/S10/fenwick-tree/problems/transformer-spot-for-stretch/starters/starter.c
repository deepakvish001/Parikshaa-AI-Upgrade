#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long prefix(const long long* tree, int i) {
    long long total = 0;
    for (; i; i &= i - 1) total += tree[i];
    return total;
}

/* Message k is (type[k], a[k], b[k]). Write house and loss of each type 2 message; return how many. */
int transformer_spots(int n, const int* place, const int* load, int q, const int* type, const int* a,
                      const int* b, int* house, long long* loss) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
