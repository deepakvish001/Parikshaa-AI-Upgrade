#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int lay(int* left) {
    int total = 0;
    for (int i = 0; i < 26; i++) {
        if (left[i] == 0) continue;
        left[i]--;
        total += 1 + lay(left);
        left[i]++;
    }
    return total;
}

/* Return how many different non-empty words the tiles can lay. */
int count_words(const char* tiles) {
    int left[26] = {0};
    for (int i = 0; tiles[i]; i++) left[tiles[i] - 'A']++;
    return lay(left);
}

int main(void) {
    int t;
    char tiles[32];
    if (scanf("%d", &t) != 1) return 0;
    while (t-- > 0 && scanf("%31s", tiles) == 1) printf("%d\n", count_words(tiles));
    return 0;
}
