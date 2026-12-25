#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int flatten(const int* val, const int* left, const int* right, int size, int* out) {
    int* st = (int*)malloc((2 * size + 2) * sizeof(int));
    int top = 0, len = 0;
    st[top++] = 1;
    while (top > 0) {
        int x = st[--top];
        if (x == 0) { out[len++] = 20001; continue; }
        out[len++] = val[x];
        st[top++] = right[x];
        st[top++] = left[x];
    }
    free(st);
    return len;
}

/* Cards are 1..n and 1..m, card 1 is the top, 0 means no card. Return 1 or 0. */
int is_branch(int n, const int* val, const int* left, const int* right,
              int m, const int* sval, const int* sleft, const int* sright) {
    int* text = (int*)malloc((2 * n + 1) * sizeof(int));
    int* pat = (int*)malloc((2 * m + 1) * sizeof(int));
    int tl = flatten(val, left, right, n, text);
    int pl = flatten(sval, sleft, sright, m, pat);
    int* fail = (int*)calloc(pl, sizeof(int));
    int k = 0, got = 0, found = 0;
    for (int i = 1; i < pl; i++) {
        while (k && pat[i] != pat[k]) k = fail[k - 1];
        if (pat[i] == pat[k]) k++;
        fail[i] = k;
    }
    for (int i = 0; i < tl && !found; i++) {
        while (got && text[i] != pat[got]) got = fail[got - 1];
        if (text[i] == pat[got]) got++;
        if (got == pl) found = 1;
    }
    free(text);
    free(pat);
    free(fail);
    return found;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* a = (int*)calloc(3 * (n + 1), sizeof(int));
    int* b = (int*)calloc(3 * (m + 1), sizeof(int));
    int *al = a + n + 1, *ar = al + n + 1, *bl = b + m + 1, *br = bl + m + 1;
    for (int i = 1; i <= n; i++) scanf("%d %d %d", &a[i], &al[i], &ar[i]);
    for (int i = 1; i <= m; i++) scanf("%d %d %d", &b[i], &bl[i], &br[i]);
    printf("%d\n", is_branch(n, a, al, ar, m, b, bl, br));
    return 0;
}
