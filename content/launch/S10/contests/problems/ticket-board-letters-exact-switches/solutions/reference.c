#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Write the smallest row (or "-1") into row, which has room for n + 3 characters. */
void ticket_board(int n, int u, int k, char* row) {
    int z = n - u, blocks = k + 1;
    for (int start = 0; start < 2; start++) {
        int nb = start == 0 ? (blocks + 1) / 2 : blocks / 2;
        int ub = blocks - nb;
        if (nb > z || ub > u || (nb == 0 && z > 0) || (ub == 0 && u > 0)) continue;
        int at = 0, seen_n = 0, seen_u = 0;
        for (int i = 0; i < blocks; i++) {
            char letter = (i + start) % 2 == 0 ? 'N' : 'U';
            int size = 1;
            if (letter == 'N') {
                if (++seen_n == 1) size = z - nb + 1;
            } else {
                if (++seen_u == ub) size = u - ub + 1;
            }
            for (int j = 0; j < size; j++) row[at++] = letter;
        }
        row[at] = '\0';
        return;
    }
    strcpy(row, "-1");
}

int main(void) {
    int n, u, k;
    if (scanf("%d %d %d", &n, &u, &k) != 3) return 0;
    char* row = (char*)malloc((size_t)n + 3);
    ticket_board(n, u, k, row);
    puts(row);
    free(row);
    return 0;
}
