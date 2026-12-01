#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char word[101];
    for (int i = 0; i < n; i++) {
        scanf("%100s", word);
        /* TODO: store the word and its key (its letters in sorted order) */
    }
    /* TODO: group by key, sort each shelf and the shelves, print the count and 1 line per shelf */
    return 0;
}
