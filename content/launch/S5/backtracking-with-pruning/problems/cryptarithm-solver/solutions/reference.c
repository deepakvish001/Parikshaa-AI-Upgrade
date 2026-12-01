#include <stdio.h>
#include <string.h>

static int cols[9][5], col_len[9], result_col[9], ncols;
static int val[26], used[10], lead[26], letters[10], nletters;
static long long cnt;
static char best[11];

void solve_column(int col, int k, int col_sum, int carry) {
    int r, total, d, i;
    /* Base case: every column is done. The sum is right only if no carry is left over. */
    if (col == ncols) {
        if (carry == 0) {
            char digits[11];
            cnt++;
            for (i = 0; i < nletters; i++) digits[i] = (char)('0' + val[letters[i]]);
            digits[nletters] = '\0';
            if (best[0] == '\0' || strcmp(digits, best) < 0) strcpy(best, digits);
        }
        return;
    }
    r = result_col[col];
    if (k < col_len[col]) {
        int ch = cols[col][k], forced, later_sum = 0, from = 0, to = 9, q;
        if (val[ch] >= 0) {
            solve_column(col, k + 1, col_sum + val[ch], carry);
            return;
        }
        /* Forced digit: ch is the last unknown letter of this column and the result digit is known. */
        forced = val[r] >= 0;
        for (q = k + 1; q < col_len[col] && forced; q++) {
            if (cols[col][q] == ch || val[cols[col][q]] < 0) forced = 0;
            else later_sum += val[cols[col][q]];
        }
        if (forced) from = to = (((val[r] - col_sum - carry - later_sum) % 10) + 10) % 10;
        for (d = from; d <= to; d++) {
            if (used[d] || (d == 0 && lead[ch])) continue;
            used[d] = 1;
            val[ch] = d;
            solve_column(col, k + 1, col_sum + d, carry);
            used[d] = 0;
            val[ch] = -1;
        }
        return;
    }
    /* All letters of this column are known: the result letter must be (col_sum + carry) % 10. */
    total = col_sum + carry;
    d = total % 10;
    if (val[r] >= 0) {
        if (val[r] == d) solve_column(col + 1, 0, 0, total / 10);
        return;
    }
    if (used[d] || (d == 0 && lead[r])) return;
    used[d] = 1;
    val[r] = d;
    solve_column(col + 1, 0, 0, total / 10);
    used[d] = 0;
    val[r] = -1;
}

/* Returns the number of solutions; best gets the smallest digit string (letters in alphabetical order). */
long long solve_puzzle(const char *puzzle) {
    char words[6][10];
    int nwords = 0, len = 0, i, c, longest = 0, seen[26] = {0};
    const char *p;
    cnt = 0;
    best[0] = '\0';
    nletters = 0;
    /* Split "W1+W2+...=R" into words; the last one is the result. */
    for (p = puzzle;; p++) {
        if (*p >= 'A' && *p <= 'Z') {
            words[nwords][len++] = *p;
            seen[*p - 'A'] = 1;
        } else {
            words[nwords][len] = '\0';
            nwords++;
            len = 0;
            if (*p == '\0') break;
        }
    }
    for (i = 0; i < nwords - 1; i++)
        if ((int)strlen(words[i]) > longest) longest = (int)strlen(words[i]);
    ncols = (int)strlen(words[nwords - 1]);
    if (longest > ncols || ncols > longest + 1) return 0;
    for (c = 0; c < 26; c++) {
        val[c] = -1;
        lead[c] = 0;
        if (seen[c]) letters[nletters++] = c;
    }
    for (i = 0; i < nwords; i++)
        if (strlen(words[i]) > 1) lead[words[i][0] - 'A'] = 1;
    for (c = 0; c < ncols; c++) {
        col_len[c] = 0;
        for (i = 0; i < nwords - 1; i++) {
            int wl = (int)strlen(words[i]);
            if (c < wl) cols[c][col_len[c]++] = words[i][wl - 1 - c] - 'A';
        }
        result_col[c] = words[nwords - 1][ncols - 1 - c] - 'A';
    }
    memset(used, 0, sizeof(used));
    solve_column(0, 0, 0, 0);
    return cnt;
}

int main(void) {
    int t, i, j;
    char puzzle[64];
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long c;
        scanf("%63s", puzzle);
        c = solve_puzzle(puzzle);
        printf("%lld\n", c);
        if (c > 0) {
            for (i = 0; puzzle[i]; i++) {
                char ch = puzzle[i];
                if (ch >= 'A' && ch <= 'Z') {
                    for (j = 0; letters[j] != ch - 'A'; j++) {
                    }
                    ch = best[j];
                }
                putchar(ch);
            }
            putchar('\n');
        }
    }
    return 0;
}
