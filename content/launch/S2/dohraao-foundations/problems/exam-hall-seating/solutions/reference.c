#include <stdio.h>
#include <string.h>

static char row[505];

/* Side-by-side pairs in one row: seats j and j + 1 both taken. */
int row_pairs(const char *row) {
    int pairs = 0, len = (int)strlen(row);
    for (int j = 0; j + 1 < len; j++)
        if (row[j] == 'S' && row[j + 1] == 'S') pairs++;
    return pairs;
}

int main(void) {
    int r, c;
    if (scanf("%d %d", &r, &c) != 2) return 0;
    long long total = 0;
    int best_row = 1, best_pairs = -1;
    for (int i = 0; i < r; i++) {
        scanf("%504s", row);
        int p = row_pairs(row);
        total += p;
        if (p > best_pairs) { /* strict >, so the first row wins a tie */
            best_pairs = p;
            best_row = i + 1;
        }
    }
    printf("%lld %d\n", total, best_row);
    return 0;
}
