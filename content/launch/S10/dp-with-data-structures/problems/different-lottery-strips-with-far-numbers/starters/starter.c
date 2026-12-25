#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long values[100005], tree[100005], current[100005];

static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return x < y ? -1 : x > y;
}

static int below(int m, long long x) {
    int lo = 0, hi = m;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (values[mid] < x) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

int count_strips(int n, long long D, const long long* a) {
    // TODO: your code here
    return 0;
}

int main(void) {
    // read the input, solve, print
    return 0;
}
