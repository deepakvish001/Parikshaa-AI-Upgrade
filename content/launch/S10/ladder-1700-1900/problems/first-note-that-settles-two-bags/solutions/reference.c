#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* notes[i] = {u, v, 1 for O or 0 for S}. Writes the note number (or -1) and the letter of each question. */
void first_known(int n, int m, int (*notes)[3], int q, int (*asks)[2], int* note_out, char* letter_out) {
    int* up = (int*)malloc((n + 1) * sizeof(int));
    int* when = (int*)malloc((n + 1) * sizeof(int));
    int* flip = (int*)calloc(n + 1, sizeof(int));
    int* group = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) {
        up[i] = i;
        when[i] = 1000000000;
        group[i] = 1;
    }
    for (int j = 1; j <= m; j++) {
        int a = notes[j - 1][0], b = notes[j - 1][1], side = notes[j - 1][2];
        while (up[a] != a) {
            side ^= flip[a];
            a = up[a];
        }
        while (up[b] != b) {
            side ^= flip[b];
            b = up[b];
        }
        if (a != b) {
            if (group[a] < group[b]) {
                int t = a;
                a = b;
                b = t;
            }
            up[b] = a;
            when[b] = j;
            flip[b] = side;
            group[a] += group[b];
        }
    }
    for (int i = 0; i < q; i++) {
        int x = asks[i][0], y = asks[i][1], last = 0, side = 0;
        while (x != y) {
            if (when[x] > when[y]) {
                int t = x;
                x = y;
                y = t;
            }
            if (up[x] == x) break;
            if (when[x] > last) last = when[x];
            side ^= flip[x];
            x = up[x];
        }
        note_out[i] = x == y ? last : -1;
        letter_out[i] = side ? 'O' : 'S';
    }
    free(up);
    free(when);
    free(flip);
    free(group);
}

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    int (*notes)[3] = malloc(m * sizeof(*notes));
    int (*asks)[2] = malloc(q * sizeof(*asks));
    for (int i = 0; i < m; i++) {
        char t;
        scanf("%d %d %c", &notes[i][0], &notes[i][1], &t);
        notes[i][2] = t == 'O';
    }
    for (int i = 0; i < q; i++) scanf("%d %d", &asks[i][0], &asks[i][1]);
    int* note_out = (int*)malloc(q * sizeof(int));
    char* letter_out = (char*)malloc(q);
    first_known(n, m, notes, q, asks, note_out, letter_out);
    for (int i = 0; i < q; i++) {
        if (note_out[i] < 0) printf("-1\n");
        else printf("%d %c\n", note_out[i], letter_out[i]);
    }
    return 0;
}
