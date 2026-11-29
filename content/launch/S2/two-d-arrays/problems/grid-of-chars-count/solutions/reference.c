#include <stdio.h>

static char g[500][502];

/* counts[k] is how many times letter number k (a = 0, b = 1, ...) appears in the whole grid. */
void letter_counts(int n, int m, int counts[26]) {
    for (int k = 0; k < 26; k++) counts[k] = 0;
    for (int r = 0; r < n; r++)
        for (int c = 0; c < m; c++) counts[g[r][c] - 'a']++;
}

/* Start from a, and move only on a strictly bigger count: a tie keeps the earlier letter. */
int best_letter(const int counts[26]) {
    int best = 0;
    for (int k = 1; k < 26; k++)
        if (counts[k] > counts[best]) best = k;
    return best;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int r = 0; r < n; r++) scanf("%501s", g[r]);
    int counts[26];
    letter_counts(n, m, counts);
    int best = best_letter(counts);
    printf("%c %d\n", 'a' + best, counts[best]);
    return 0;
}
