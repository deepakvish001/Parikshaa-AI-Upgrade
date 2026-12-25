#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int kid_[27005][26], at_[27005], kids_[27005], rows_, cols_;
static char board_[12][12];
static char hit_[3005];

static void walk(int i, int j, int parent) {
    char ch = board_[i][j];
    if (ch == '#') return;
    int node = kid_[parent][ch - 'A'];
    if (!node) return;
    if (at_[node] >= 0) {
        hit_[at_[node]] = 1;
        at_[node] = -1;
    }
    board_[i][j] = '#';
    if (i > 0) walk(i - 1, j, node);
    if (i + 1 < rows_) walk(i + 1, j, node);
    if (j > 0) walk(i, j - 1, node);
    if (j + 1 < cols_) walk(i, j + 1, node);
    board_[i][j] = ch;
    if (at_[node] < 0 && kids_[node] == 0) {
        kid_[parent][ch - 'A'] = 0;
        kids_[parent]--;
    }
}
/* Sets traced[w] to 1 for every code w that can be traced in the grid. */
void traced_codes(int r, int c, char grid[][12], int w, char words[][12], char* traced) {
    rows_ = r;
    cols_ = c;
    for (int i = 0; i < r; i++) memcpy(board_[i], grid[i], 12);
    memset(at_, -1, sizeof(at_));
    int total = 1;
    for (int k = 0; k < w; k++) {
        int node = 0;
        for (const char* p = words[k]; *p; p++) {
            if (!kid_[node][*p - 'A']) {
                kid_[node][*p - 'A'] = total++;
                kids_[node]++;
            }
            node = kid_[node][*p - 'A'];
        }
        at_[node] = k;
    }
    for (int i = 0; i < r; i++)
        for (int j = 0; j < c; j++) walk(i, j, 0);
    for (int k = 0; k < w; k++) traced[k] = hit_[k];
}

int main(void) {
    static char grid[12][12], words[3005][12], traced[3005];
    int r, c, w;
    if (scanf("%d %d", &r, &c) != 2) return 0;
    for (int i = 0; i < r; i++) scanf("%11s", grid[i]);
    scanf("%d", &w);
    for (int i = 0; i < w; i++) scanf("%11s", words[i]);
    traced_codes(r, c, grid, w, words, traced);
    int total = 0;
    for (int i = 0; i < w; i++) total += traced[i];
    printf("%d\n", total);
    for (int i = 0; i < w; i++)
        if (traced[i]) puts(words[i]);
    return 0;
}
