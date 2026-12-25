#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* s is a string of 0 and 1. Writes the places (from 1) of a smallest set of turns into at and returns
   how many there are, or -1 if impossible. */
int frame_turns(const char* s, int k, int* at) {
    int n = strlen(s);
    int g = n, b = k;
    while (b) {
        int rest = g % b;
        g = b;
        b = rest;
    }
    int size = n / g;
    int* x = (int*)calloc(n, sizeof(int));
    int* ones = (int*)calloc(g, sizeof(int));
    int* flip = (int*)calloc(g, sizeof(int));
    int total = 0;
    for (int r = 0; r < g && total == 0; r++) {
        int j = r, value = 0;
        for (int step = 0; step < size; step++) {
            x[j] = value;
            j = (j + k) % n;
            value ^= (s[j] - '0') ^ (s[(j + n - 1) % n] - '0');
        }
        if (value) total = -1;
    }
    int parity = s[0] - '0';
    for (int u = 0; u < k; u++) parity ^= x[(n - u) % n];
    int odd = (k / g) % 2;
    if (!odd && parity) total = -1;
    if (total == 0) {
        for (int i = 0; i < n; i++) ones[i % g] += x[i];
        int chosen = 0, cheapest = 0;
        for (int r = 0; r < g; r++) {
            flip[r] = 2 * ones[r] > size ? 1 : 0;
            chosen ^= flip[r];
            if (abs(size - 2 * ones[r]) < abs(size - 2 * ones[cheapest])) cheapest = r;
        }
        if (odd && chosen != parity) flip[cheapest] ^= 1;
        for (int i = 0; i < n; i++)
            if (x[i] ^ flip[i % g]) at[total++] = i + 1;
    }
    free(x);
    free(ones);
    free(flip);
    return total;
}

int main(void) {
    int cases;
    if (scanf("%d", &cases) != 1) return 0;
    char* s = (char*)malloc(100005);
    int* at = (int*)malloc(100005 * sizeof(int));
    while (cases--) {
        int n, k;
        if (scanf("%d %d %100000s", &n, &k, s) != 3) return 0;
        int c = frame_turns(s, k, at);
        printf("%d", c);
        for (int i = 0; i < c; i++) printf(" %d", at[i]);
        putchar('\n');
    }
    free(s);
    free(at);
    return 0;
}
