#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* rows[j] holds sizes[j] things of carton j; index 0 is not used. */
typedef struct {
    int** rows;
    const int* sizes;
    int* carton;
    int* at;
    int top;
} Reader;

Reader* reader_new(int m, int** rows, const int* sizes) {
    Reader* r = (Reader*)calloc(1, sizeof(Reader));
    r->rows = rows;
    r->sizes = sizes;
    r->carton = (int*)calloc(m + 1, sizeof(int));
    r->at = (int*)calloc(m + 1, sizeof(int));
    r->carton[0] = 1;
    r->top = 1;
    return r;
}

int reader_has_next(Reader* r) {
    while (r->top > 0) {
        int c = r->carton[r->top - 1];
        int i = r->at[r->top - 1];
        if (i == r->sizes[c]) {
            r->top--;
        } else if (r->rows[c][i] < 0) {
            r->at[r->top - 1]++;
            r->carton[r->top] = -r->rows[c][i];
            r->at[r->top] = 0;
            r->top++;
        } else {
            return 1;
        }
    }
    return 0;
}

int reader_next(Reader* r) {
    if (!reader_has_next(r)) return -1;
    return r->rows[r->carton[r->top - 1]][r->at[r->top - 1]++];
}

int reader_skip(Reader* r) {
    if (!reader_has_next(r)) return 0;
    r->top--;
    return 1;
}

int main(void) {
    int m, q;
    if (scanf("%d %d", &m, &q) != 2) return 0;
    int** rows = (int**)calloc(m + 1, sizeof(int*));
    int* sizes = (int*)calloc(m + 1, sizeof(int));
    for (int i = 1; i <= m; i++) {
        scanf("%d", &sizes[i]);
        rows[i] = (int*)malloc((sizes[i] + 1) * sizeof(int));
        for (int j = 0; j < sizes[i]; j++) scanf("%d", &rows[i][j]);
    }
    Reader* r = reader_new(m, rows, sizes);
    while (q--) {
        char op[16];
        scanf("%15s", op);
        if (op[0] == 'n') printf("%d\n", reader_next(r));
        else if (op[0] == 's') printf("%d\n", reader_skip(r));
        else printf("%d\n", reader_has_next(r));
    }
    return 0;
}
