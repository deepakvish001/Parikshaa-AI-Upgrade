#include <stdio.h>

static char g[500][502];

/* Fill counts: box k is how many times letter number k (a = 0, b = 1, ...)
   appears in the grid g (n rows, m columns). */
void letter_counts(int n, int m, int counts[26]) {
    for (int k = 0; k < 26; k++) counts[k] = 0;
    /* TODO: your code here */
}

/* Return the letter number with the biggest count. On a tie, the earlier letter. */
int best_letter(const int counts[26]) {
    /* TODO: your code here */
    return 0;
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
