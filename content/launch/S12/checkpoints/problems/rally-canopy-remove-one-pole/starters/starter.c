#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long X[50005], H[50005];
static int hull[50005], part[50005];

static int add(int* st, int size, int i) {
    while (size > 1) {
        int p = st[size - 2], q = st[size - 1];
        if ((X[q] - X[p]) * (H[i] - H[p]) - (H[q] - H[p]) * (X[i] - X[p]) < 0) break;
        size--;
    }
    st[size] = i;
    return size + 1;
}

static long long edge(int p, int q) {
    return (X[q] - X[p]) * (H[p] + H[q]);
}

static long long wall(const int* st, int size) {
    long long s = 0;
    for (int i = 1; i < size; i++) s += edge(st[i - 1], st[i]);
    return s;
}

/* X[i], H[i] describe pole i+1. Returns the pole and writes twice the area. */
int remove_pole(int n, long long* twice) {
    /* TODO: your code here */
    *twice = 0;
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
