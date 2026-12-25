#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int* z_array(const char* s, int n) {
    int* z = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1, left = 0, right = 0; i < n; i++) {
        int k = 0;
        if (i < right) k = right - i < z[i - left] ? right - i : z[i - left];
        while (i + k < n && s[k] == s[i + k]) k++;
        z[i] = k;
        if (i + k > right) {
            left = i;
            right = i + k;
        }
    }
    return z;
}

/* Returns the number of windows carrying p and writes the first start (0 if none). */
int find_headline(const char* p, const char* t, int* first) {
    /* TODO: your code here */
    *first = 0;
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
