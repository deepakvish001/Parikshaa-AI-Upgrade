#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int cmp_key(const void* x, const void* y) {
    long long a = *(const long long*)x, b = *(const long long*)y;
    return (a > b) - (a < b);
}
/* h[i] is a height, year[i] is 'S' or 'J'. Team of k with at least m seniors. */
int smallest_gap(int n, const int* h, const char* year, int k, int m) {
    long long* order = (long long*)malloc(n * sizeof(long long));
    int* seniors = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) order[i] = 2LL * h[i] + (year[i] == 'S');
    qsort(order, n, sizeof(long long), cmp_key);
    int s = 0;
    for (int i = 0; i < n; i++)
        if (order[i] % 2 == 1) seniors[s++] = i;
    int best = -1, first = 0;
    for (int low = 0; low < n; low++) {
        int right = low + k - 1;
        if (m > 0) {
            while (first < s && seniors[first] < low) first++;
            if (first + m > s) break;
            if (seniors[first + m - 1] > right) right = seniors[first + m - 1];
        }
        if (right >= n) break;
        int gap = (int)(order[right] / 2 - order[low] / 2);
        if (best < 0 || gap < best) best = gap;
    }
    free(order);
    free(seniors);
    return best;
}

int main(void) {
    int n, k, m;
    if (scanf("%d %d %d", &n, &k, &m) != 3) return 0;
    int* h = (int*)malloc(n * sizeof(int));
    char* year = (char*)malloc(n + 1);
    for (int i = 0; i < n; i++)
        if (scanf("%d", &h[i]) != 1) return 0;
    if (scanf("%s", year) != 1) return 0;
    printf("%d\n", smallest_gap(n, h, year, k, m));
    free(h);
    free(year);
    return 0;
}
