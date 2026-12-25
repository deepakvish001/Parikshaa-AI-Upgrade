#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return how many different rotations of s are strictly bigger than s. */
int bigger_rotations(const char* s) {
    int n = strlen(s);
    char* d = (char*)malloc(2 * n + 1);
    memcpy(d, s, n);
    memcpy(d + n, s, n);
    d[2 * n] = 0;
    int* z = (int*)calloc(2 * n, sizeof(int));
    for (int i = 1, left = 0, right = 0; i < 2 * n; i++) {
        int k = 0;
        if (i < right) k = right - i < z[i - left] ? right - i : z[i - left];
        while (i + k < 2 * n && d[k] == d[i + k]) k++;
        z[i] = k;
        if (i + k > right) {
            left = i;
            right = i + k;
        }
    }
    int total = 0;
    for (int i = 1; i < n; i++) {
        if (z[i] >= n) break;
        if (d[i + z[i]] > d[z[i]]) total++;
    }
    free(d);
    free(z);
    return total;
}

int main(void) {
    static char s[400005];
    int n;
    if (scanf("%d %400000s", &n, s) != 2) return 0;
    printf("%d\n", bigger_rotations(s));
    return 0;
}
