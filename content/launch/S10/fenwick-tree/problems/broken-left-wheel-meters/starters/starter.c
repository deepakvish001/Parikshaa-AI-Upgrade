#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static void put(int n, int* value, long long* tree, unsigned char* live, int i, int x) {
    int delta = x - value[i];
    value[i] = x;
    live[i] = x != 0;
    for (; i <= n; i += i & -i) tree[i] += delta;
}

static long long prefix(const long long* tree, int i) {
    long long total = 0;
    for (; i; i &= i - 1) total += tree[i];
    return total;
}

/* Message k is (type[k], a[k], b[k]). Write the sums of type 3 in out and return how many. */
int wheel_totals(int n, const int* reading, int q, const int* type, const int* a, const int* b, long long* out) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
