#include <stdio.h>
#include <string.h>

int rows, cols, k, nslots;
char grid[8][16];          /* '+' wall, '-' empty slot cell, or a letter already written */
int slot_r[16][8], slot_c[16][8], slot_len[16]; /* the cells of each slot, in reading order */
char words[8][16];
int used[8];               /* used[i] is 1 when words[i] is already in some slot */

/* A slot is a maximal run of non-wall cells, across or down, of length at least 2. */
void find_slots(void) {
    nslots = 0;
    for (int r = 0; r < rows; r++)
        for (int c = 0; c < cols;) {
            if (grid[r][c] == '+') { c++; continue; }
            int start = c;
            while (c < cols && grid[r][c] != '+') c++;
            if (c - start >= 2) {
                slot_len[nslots] = c - start;
                for (int x = start; x < c; x++) { slot_r[nslots][x - start] = r; slot_c[nslots][x - start] = x; }
                nslots++;
            }
        }
    for (int c = 0; c < cols; c++)
        for (int r = 0; r < rows;) {
            if (grid[r][c] == '+') { r++; continue; }
            int start = r;
            while (r < rows && grid[r][c] != '+') r++;
            if (r - start >= 2) {
                slot_len[nslots] = r - start;
                for (int y = start; y < r; y++) { slot_r[nslots][y - start] = y; slot_c[nslots][y - start] = c; }
                nslots++;
            }
        }
}

/* Slots 0 .. s - 1 hold a word each. Return 1 when every slot is filled. */
int fill_slots(int s) {
    if (s == nslots) return 1;
    int len = slot_len[s];
    for (int i = 0; i < k; i++) {
        if (used[i] || (int)strlen(words[i]) != len) continue;
        int fits = 1;
        for (int j = 0; j < len && fits; j++) {
            char ch = grid[slot_r[s][j]][slot_c[s][j]];
            if (ch != '-' && ch != words[i][j]) fits = 0;
        }
        if (!fits) continue;
        int wrote[8], nw = 0; /* indexes j of the cells this word wrote */
        for (int j = 0; j < len; j++)
            if (grid[slot_r[s][j]][slot_c[s][j]] == '-') {
                grid[slot_r[s][j]][slot_c[s][j]] = words[i][j];
                wrote[nw++] = j;
            }
        used[i] = 1;
        if (fill_slots(s + 1)) return 1;
        used[i] = 0;
        for (int q = 0; q < nw; q++) grid[slot_r[s][wrote[q]]][slot_c[s][wrote[q]]] = '-';
    }
    return 0;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        if (scanf("%d %d %d", &rows, &cols, &k) != 3) return 0;
        for (int r = 0; r < rows; r++)
            if (scanf("%15s", grid[r]) != 1) return 0;
        for (int i = 0; i < k; i++) {
            if (scanf("%15s", words[i]) != 1) return 0;
            used[i] = 0;
        }
        find_slots();
        fill_slots(0);
        for (int r = 0; r < rows; r++) puts(grid[r]);
    }
    return 0;
}
