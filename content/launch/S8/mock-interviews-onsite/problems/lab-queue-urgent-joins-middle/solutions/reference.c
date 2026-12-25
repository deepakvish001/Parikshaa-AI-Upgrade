#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* kinds[i] is 'J', 'U' or 'S'. Writes the answers of the S events to out and returns how many. */
int serve_tokens(int q, const char* kinds, const int* xs, int* out) {
    /* two deques in plain arrays, with room on both sides */
    int* front = (int*)malloc((2 * q + 5) * sizeof(int));
    int* back = (int*)malloc((2 * q + 5) * sizeof(int));
    int fh = q + 2, ft = q + 2, bh = q + 2, bt = q + 2, m = 0;
    for (int i = 0; i < q; i++) {
        if (kinds[i] == 'J') back[bt++] = xs[i];
        else if (kinds[i] == 'U') front[ft++] = xs[i];
        else out[m++] = fh == ft ? -1 : front[fh++];
        if (ft - fh > bt - bh + 1) {
            --bh;
            back[bh] = front[--ft];
        } else if (ft - fh < bt - bh) {
            front[ft++] = back[bh++];
        }
    }
    free(front);
    free(back);
    return m;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    char* kinds = (char*)malloc(q);
    int* xs = (int*)calloc(q, sizeof(int));
    int* out = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < q; i++) {
        scanf(" %c", &kinds[i]);
        if (kinds[i] != 'S') scanf("%d", &xs[i]);
    }
    int m = serve_tokens(q, kinds, xs, out);
    for (int i = 0; i < m; i++) printf("%d ", out[i]);
    printf("\n");
    return 0;
}
