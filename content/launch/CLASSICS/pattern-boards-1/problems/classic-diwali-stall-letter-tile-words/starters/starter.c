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
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
