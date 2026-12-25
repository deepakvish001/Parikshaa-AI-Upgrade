#include <stdio.h>

int *kth_seat(int *rows[], const int len[], int r, int k) {
    for (int i = 0; i < r; i++) {
        if (k <= len[i]) return rows[i] + (k - 1);
        k -= len[i];
    }
    return NULL;
}

int column_total(int *rows[], const int len[], int r, int c) {
    int total = 0;
    for (int i = 0; i < r; i++)
        if (c <= len[i]) total += rows[i][c - 1];
    return total;
}

int main(void) {
    static int pool[4000];
    int *rows[100];
    int len[100];
    int buf[100][10];
    int r, q;
    if (scanf("%d", &r) != 1) return 0;
    for (int i = 0; i < r; i++) {
        scanf("%d", &len[i]);
        for (int j = 0; j < len[i]; j++) scanf("%d", &buf[i][j]);
    }
    /* the last row is stored first, so the rows do not follow one another in order */
    int at = 1;
    for (int i = r - 1; i >= 0; i--) {
        rows[i] = pool + at;
        for (int j = 0; j < len[i]; j++) pool[at++] = buf[i][j];
    }
    scanf("%d", &q);
    while (q-- > 0) {
        int kind, x;
        scanf("%d %d", &kind, &x);
        if (kind == 3) {
            printf("%d\n", column_total(rows, len, r, x));
            continue;
        }
        int v = 0;
        if (kind == 2) scanf("%d", &v);
        int *seat = kth_seat(rows, len, r, x);
        if (seat == NULL) puts("none");
        else if (kind == 1) printf("%d\n", *seat);
        else *seat = v;
    }
    for (int i = 0; i < r; i++) {
        printf("%d", len[i]);
        for (int j = 0; j < len[i]; j++) printf(" %d", rows[i][j]);
        putchar('\n');
    }
    return 0;
}
