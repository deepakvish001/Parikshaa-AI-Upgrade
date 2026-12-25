#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return the greatest length of a joined text with no repeated letter. */
int longest_password(int n, char words[][27]) {
    int* masks = (int*)malloc(sizeof(int) << n);
    int size = 1, best = 0;
    masks[0] = 0;
    for (int w = 0; w < n; w++) {
        int bits = 0, usable = 1;
        for (int i = 0; words[w][i]; i++) {
            int bit = 1 << (words[w][i] - 'a');
            if (bits & bit) usable = 0;
            bits |= bit;
        }
        if (!usable) continue;
        int old = size;
        for (int i = 0; i < old; i++) {
            if (masks[i] & bits) continue;
            int joined = masks[i] | bits;
            masks[size++] = joined;
            int letters = __builtin_popcount(joined);
            if (letters > best) best = letters;
        }
    }
    free(masks);
    return best;
}

int main(void) {
    int n;
    static char words[20][27];
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%26s", words[i]);
    printf("%d\n", longest_password(n, words));
    return 0;
}
