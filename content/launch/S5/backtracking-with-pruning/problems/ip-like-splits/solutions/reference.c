#include <stdio.h>
#include <string.h>

static char s[32];
static int n, count_found;
static int cut_start[4], cut_len[4];

/* part: how many numbers are placed already; pos: where the next number starts.
   Every code found is printed at once. */
void place(int part, int pos) {
    if (part == 4) {
        /* Base case: four numbers; a code only if every digit is used. */
        if (pos == n) {
            for (int k = 0; k < 4; k++) {
                if (k) putchar('.');
                printf("%.*s", cut_len[k], s + cut_start[k]);
            }
            putchar('\n');
            count_found++;
        }
        return;
    }
    int left = 4 - part;
    int rest = n - pos;
    /* Prune: every number left needs 1 to 3 digits. */
    if (rest < left || rest > 3 * left) return;
    int value = 0;
    for (int size = 1; size <= 3; size++) {
        if (pos + size > n) break;
        /* No leading zeros: after a 0, a longer piece also starts with 0. */
        if (size > 1 && s[pos] == '0') break;
        value = value * 10 + (s[pos + size - 1] - '0');
        /* At most 255: a longer piece is even bigger. */
        if (value > 255) break;
        cut_start[part] = pos;
        cut_len[part] = size;
        place(part + 1, pos + size);
    }
}

/* Prints every code of s in order and returns how many there are. */
int find_codes(void) {
    n = (int)strlen(s);
    count_found = 0;
    place(0, 0);
    return count_found;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        scanf("%31s", s);
        printf("%d\n", find_codes());
    }
    return 0;
}
