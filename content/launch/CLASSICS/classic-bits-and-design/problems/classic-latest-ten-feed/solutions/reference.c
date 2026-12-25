#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Event k is (kind[k], a[k], b[k]). Print one line for every look. */
void feed(int n, int q, const int* kind, const int* a, const int* b) {
    static int last[100001], before[50001], size[100001];
    static int* follows[100001];
    int number = 0;
    for (int k = 0; k < q; k++) {
        int x = a[k], y = b[k];
        if (kind[k] == 1) {
            before[++number] = last[x];
            last[x] = number;
        } else if (kind[k] == 2 || kind[k] == 3) {
            int at = 0;
            while (at < size[x] && follows[x][at] != y) at++;
            if (kind[k] == 2 && at == size[x] && x != y) {
                if (!follows[x]) follows[x] = (int*)malloc(100 * sizeof(int));
                follows[x][size[x]++] = y;
            } else if (kind[k] == 3 && at < size[x]) {
                follows[x][at] = follows[x][--size[x]];
            }
        } else {
            int heads[101], m = 0, shown = 0;
            heads[m++] = last[x];
            for (int i = 0; i < size[x]; i++) heads[m++] = last[follows[x][i]];
            while (shown < 10) {
                int best = 0;
                for (int i = 1; i < m; i++)
                    if (heads[i] > heads[best]) best = i;
                if (!heads[best]) break;
                printf("%d ", heads[best]);
                heads[best] = before[heads[best]];
                shown++;
            }
            if (!shown) printf("-1");
            printf("\n");
        }
    }
}

int main(void) {
    static int kind[50000], a[50000], b[50000];
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int k = 0; k < q; k++) {
        scanf("%d %d", &kind[k], &a[k]);
        if (kind[k] == 2 || kind[k] == 3) scanf("%d", &b[k]);
    }
    feed(n, q, kind, a, b);
    return 0;
}
