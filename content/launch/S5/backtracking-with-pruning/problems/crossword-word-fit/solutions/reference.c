#include <stdio.h>
#include <string.h>

int rows, cols, k, nslots = 0;
char grid[8][9];
char words[8][9];
int used[8];
/* Each slot is {r, c, dr, dc, len}. At most 2 * 8 * 4 runs of length 2 or more fit in 8 x 8. */
int slots[80][5];

/* Every maximal run of '-' of length at least 2, across and down. */
void find_slots(void) {
    const int dirs[2][2] = {{0, 1}, {1, 0}};
    for (int d = 0; d < 2; d++) {
        int dr = dirs[d][0], dc = dirs[d][1];
        for (int r = 0; r < rows; r++)
            for (int c = 0; c < cols; c++) {
                if (grid[r][c] != '-') continue;
                int pr = r - dr, pc = c - dc;
                if (pr >= 0 && pc >= 0 && grid[pr][pc] == '-') continue; /* not the first cell of its run */
                int len = 0;
                while (r + dr * len < rows && c + dc * len < cols && grid[r + dr * len][c + dc * len] == '-') len++;
                if (len >= 2) {
                    int *s = slots[nslots++];
                    s[0] = r; s[1] = c; s[2] = dr; s[3] = dc; s[4] = len;
                }
            }
    }
}

/* Do slots a and b share a cell? */
int crosses(const int *a, const int *b) {
    for (int i = 0; i < a[4]; i++)
        for (int j = 0; j < b[4]; j++)
            if (a[0] + a[2] * i == b[0] + b[2] * j && a[1] + a[3] * i == b[1] + b[3] * j) return 1;
    return 0;
}

/* Most constrained first: the longest slot, then always the slot that crosses the most slots
   already chosen (ties: the longer one, then the first found). Each crossing fixes a letter.
   Slots 0..done-1 are the chosen ones; the best of the rest is moved to position done. */
void order_slots(void) {
    for (int done = 0; done < nslots; done++) {
        int best = -1, best_cross = -1, best_len = -1;
        for (int idx = done; idx < nslots; idx++) {
            int cross = 0;
            for (int t = 0; t < done; t++) cross += crosses(slots[idx], slots[t]);
            if (cross > best_cross || (cross == best_cross && slots[idx][4] > best_len)) {
                best = idx;
                best_cross = cross;
                best_len = slots[idx][4];
            }
        }
        /* Take slot best out and put it at position done, keeping the others in their order. */
        int keep[5];
        for (int t = 0; t < 5; t++) keep[t] = slots[best][t];
        for (int idx = best; idx > done; idx--)
            for (int t = 0; t < 5; t++) slots[idx][t] = slots[idx - 1][t];
        for (int t = 0; t < 5; t++) slots[done][t] = keep[t];
    }
}

/* Every cell of the slot is still empty or already holds the same letter. */
int fits(const char *word, int r, int c, int dr, int dc) {
    for (int j = 0; word[j]; j++) {
        char ch = grid[r + dr * j][c + dc * j];
        if (ch != '-' && ch != word[j]) return 0;
    }
    return 1;
}

/* Slots 0..i-1 are filled. Fill slots i, i+1, ... and return 1 when the whole grid is filled. */
int fill_slot(int i) {
    if (i == nslots) return 1;
    int r = slots[i][0], c = slots[i][1], dr = slots[i][2], dc = slots[i][3], len = slots[i][4];
    for (int w = 0; w < k; w++) {
        if (used[w] || (int)strlen(words[w]) != len) continue;
        if (!fits(words[w], r, c, dr, dc)) continue;
        int wrote[8], count = 0;
        for (int j = 0; j < len; j++) {
            int rr = r + dr * j, cc = c + dc * j;
            if (grid[rr][cc] == '-') {
                grid[rr][cc] = words[w][j];
                wrote[count++] = rr * cols + cc;
            }
        }
        used[w] = 1;
        if (fill_slot(i + 1)) return 1;
        used[w] = 0;
        for (int q = 0; q < count; q++) grid[wrote[q] / cols][wrote[q] % cols] = '-';
    }
    return 0;
}

int main(void) {
    if (scanf("%d %d", &rows, &cols) != 2) return 0;
    for (int r = 0; r < rows; r++)
        if (scanf("%8s", grid[r]) != 1) return 0;
    if (scanf("%d", &k) != 1) return 0;
    for (int w = 0; w < k; w++)
        if (scanf("%8s", words[w]) != 1) return 0;
    find_slots();
    order_slots();
    fill_slot(0);
    for (int r = 0; r < rows; r++) puts(grid[r]);
    return 0;
}
