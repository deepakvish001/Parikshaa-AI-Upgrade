#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define M 998244353LL

/* Adds a path of `length` bans to the polynomial base of size top, keeping at most cap terms, into out. */
static int path(const long long* base, int top, int length, int cap, long long* out) {
    static long long used[2005];
    for (int j = 0; j < cap; j++) {
        out[j] = j < top ? base[j] : 0;
        used[j] = 0;
    }
    for (int step = 0; step < length; step++) {
        if (top < cap) top++;
        for (int j = top - 1; j >= 0; j--) {
            long long both = (out[j] + used[j]) % M;
            used[j] = j > 0 ? out[j - 1] : 0;
            out[j] = both;
        }
    }
    for (int j = 0; j < top; j++) out[j] = (out[j] + used[j]) % M;
    return top;
}

static int root(int* parent, int v) {
    while (parent[v] != v) v = parent[v] = parent[parent[v]];
    return v;
}

/* bans holds pilot and aircraft of each ban, one after the other. */
long long count_assignments(int n, int m, const int* bans) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
