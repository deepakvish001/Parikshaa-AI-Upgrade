#include <stdio.h>
#include <string.h>

static const int DI[4] = {-1, 1, 0, 0}; /* up, down, left, right: side neighbours only */
static const int DJ[4] = {0, 0, -1, 1};
static char grid[6][8];
static char word[16];
static int rows, cols, wlen, have[26];

int trace_from(int k, int i, int j) {
    /* Off the board, a wrong letter, or a cell already on the trail ('#' matches no letter). */
    if (i < 0 || i >= rows || j < 0 || j >= cols || grid[i][j] != word[k]) return 0;
    /* Base case: the last letter matched. */
    if (k == wlen - 1) return 1;
    char keep = grid[i][j];
    grid[i][j] = '#';
    int ok = 0;
    for (int d = 0; d < 4 && !ok; d++) ok = trace_from(k + 1, i + DI[d], j + DJ[d]);
    grid[i][j] = keep; /* unchoose */
    return ok;
}

int has_trail(void) {
    /* Prune before searching: a letter needed more often than the grid has it means no. */
    int need[26] = {0};
    for (int x = 0; x < wlen; x++) need[word[x] - 'a']++;
    for (int x = 0; x < 26; x++)
        if (need[x] > have[x]) return 0;
    for (int i = 0; i < rows; i++)
        for (int j = 0; j < cols; j++)
            if (trace_from(0, i, j)) return 1;
    return 0;
}

int main(void) {
    int q;
    if (scanf("%d %d %d", &rows, &cols, &q) != 3) return 0;
    for (int i = 0; i < rows; i++) {
        scanf("%7s", grid[i]);
        for (int j = 0; j < cols; j++) have[grid[i][j] - 'a']++;
    }
    for (int t = 0; t < q; t++) {
        scanf("%15s", word);
        wlen = strlen(word);
        puts(has_trail() ? "YES" : "NO");
    }
    return 0;
}
