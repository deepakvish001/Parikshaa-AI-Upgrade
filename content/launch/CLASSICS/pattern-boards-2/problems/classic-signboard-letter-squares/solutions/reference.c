#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_word(const void* a, const void* b) {
    return strcmp((const char*)a, (const char*)b);
}

static void place(char (*sorted)[8], int n, int size, int k, int* rows, int* found, int* total) {
    if (k == size) {
        memcpy(found + (size_t)*total * size, rows, size * sizeof(int));
        (*total)++;
        return;
    }
    char begin[8];
    for (int r = 0; r < k; r++) begin[r] = sorted[rows[r]][k];
    int low = 0, high = n;
    while (low < high) {
        int mid = (low + high) / 2;
        if (strncmp(sorted[mid], begin, k) < 0) low = mid + 1;
        else high = mid;
    }
    for (int i = low; i < n && strncmp(sorted[i], begin, k) == 0; i++) {
        rows[k] = i;
        place(sorted, n, size, k + 1, rows, found, total);
    }
}

/* Sort the words, then write each square as size row indexes into found. Return the number of squares. */
int word_squares(char (*words)[8], int n, int size, int* found) {
    qsort(words, n, sizeof(words[0]), by_word);
    int rows[8];
    int total = 0;
    place(words, n, size, 0, rows, found, &total);
    return total;
}

static char words[1005][8];
static int found[3005 * 8];

int main(void) {
    int n, size;
    if (scanf("%d %d", &n, &size) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%7s", words[i]);
    int total = word_squares(words, n, size, found);
    printf("%d\n", total);
    for (int s = 0; s < total; s++) {
        for (int i = 0; i < size; i++) printf("%s%s", i ? " " : "", words[found[s * size + i]]);
        printf("\n");
    }
    return 0;
}
