#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int fits_notes(int n, const int* x, const int* y, const int* flip, int k) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* next = (int*)malloc((2 * k + 1) * sizeof(int));
    int* to = (int*)malloc((2 * k + 1) * sizeof(int));
    int* w = (int*)malloc((2 * k + 1) * sizeof(int));
    int* van = (int*)malloc((n + 1) * sizeof(int));
    int* stack = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) head[i] = van[i] = -1;
    int e = 0, ok = 1;
    for (int i = 0; i < k; i++) {
        to[e] = y[i];
        w[e] = flip[i];
        next[e] = head[x[i]];
        head[x[i]] = e++;
        to[e] = x[i];
        w[e] = flip[i];
        next[e] = head[y[i]];
        head[y[i]] = e++;
    }
    for (int start = 1; start <= n && ok; start++) {
        if (van[start] >= 0) continue;
        van[start] = 0;
        int top = 0;
        stack[top++] = start;
        while (top > 0 && ok) {
            int u = stack[--top];
            for (int j = head[u]; j >= 0; j = next[j]) {
                int want = van[u] ^ w[j];
                if (van[to[j]] < 0) {
                    van[to[j]] = want;
                    stack[top++] = to[j];
                } else if (van[to[j]] != want) {
                    ok = 0;
                }
            }
        }
    }
    free(head); free(next); free(to); free(w); free(van); free(stack);
    return ok;
}

/* flip[i] is 1 for a D note and 0 for an S note. */
int first_bad_note(int n, int m, const int* x, const int* y, const int* flip) {
    int low = 0, high = m;
    while (low < high) {
        int mid = (low + high + 1) / 2;
        if (fits_notes(n, x, y, flip, mid)) low = mid;
        else high = mid - 1;
    }
    return low < m ? low + 1 : 0;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* x = (int*)malloc((m + 1) * sizeof(int));
    int* y = (int*)malloc((m + 1) * sizeof(int));
    int* flip = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) {
        char kind;
        if (scanf("%d %d %c", &x[i], &y[i], &kind) != 3) return 0;
        flip[i] = kind == 'D';
    }
    printf("%d\n", first_bad_note(n, m, x, y, flip));
    free(x); free(y); free(flip);
    return 0;
}
