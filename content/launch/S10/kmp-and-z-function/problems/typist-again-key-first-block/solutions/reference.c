#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the least time and writes the block length; 0 means the button is not used. */
long long fewest_presses(const char* s, int c, int* block) {
    int n = strlen(s);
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
    long long saved = 0;
    *block = 0;
    for (int size = 1; size < n; size++) {
        long long gain = (long long)(size - c) * (z[size] / size);
        if (gain > saved) {
            saved = gain;
            *block = size;
        }
    }
    free(z);
    return n - saved;
}

int main(void) {
    static char s[300005];
    int n, c, block;
    if (scanf("%d %d %300000s", &n, &c, s) != 3) return 0;
    long long best = fewest_presses(s, c, &block);
    printf("%lld %d\n", best, block);
    return 0;
}
