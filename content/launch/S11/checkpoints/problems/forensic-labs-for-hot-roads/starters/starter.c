#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int w, a, b;
} Road;

static int by_heat(const void* p, const void* q) {
    int x = ((const Road*)p)->w, y = ((const Road*)q)->w;
    return (x > y) - (x < y);
}

static int down(const void* p, const void* q) {
    long long x = *(const long long*)p, y = *(const long long*)q;
    return (x < y) - (x > y);
}

static int find_boss(int* boss, int x) {
    while (boss[x] != x) {
        boss[x] = boss[boss[x]];
        x = boss[x];
    }
    return x;
}

/* Road j joins a[j] and b[j] with heat w[j]. Writes the totals for k = 1..n. */
void lab_damage(int n, int m, const int* a, const int* b, const int* w, long long* totals) {
    /* TODO: your code here */
    for (int k = 0; k < n; k++) totals[k] = 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
