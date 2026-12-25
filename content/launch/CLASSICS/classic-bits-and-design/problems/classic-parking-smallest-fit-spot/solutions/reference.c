#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int heap[4][100001], len[4];
static void heap_push(int s, int x) {
    int i = len[s]++;
    while (i > 0 && heap[s][(i - 1) / 2] > x) {
        heap[s][i] = heap[s][(i - 1) / 2];
        i = (i - 1) / 2;
    }
    heap[s][i] = x;
}
static int heap_pop(int s) {
    int top = heap[s][0], x = heap[s][--len[s]], i = 0;
    while (2 * i + 1 < len[s]) {
        int c = 2 * i + 1;
        if (c + 1 < len[s] && heap[s][c + 1] < heap[s][c]) c++;
        if (heap[s][c] >= x) break;
        heap[s][i] = heap[s][c];
        i = c;
    }
    heap[s][i] = x;
    return top;
}

/* spots[i] is the size of spot i + 1; event k is kind[k], v[k], s[k]. Fill out[k]. */
void parking(int n, const int* spots, int q, const int* kind, const int* v, const int* s, int* out) {
    static int where[100001];
    for (int i = 0; i < n; i++) heap_push(spots[i], i + 1);
    for (int k = 0; k < q; k++) {
        out[k] = -1;
        if (kind[k] == 1) {
            for (int z = s[k]; z <= 3; z++) {
                if (len[z]) {
                    out[k] = heap_pop(z);
                    where[v[k]] = out[k];
                    break;
                }
            }
        } else if (where[v[k]]) {
            out[k] = where[v[k]];
            where[v[k]] = 0;
            heap_push(spots[out[k] - 1], out[k]);
        }
    }
}

int main(void) {
    static int spots[100000], kind[100000], v[100000], s[100000], out[100000];
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &spots[i]);
    for (int k = 0; k < q; k++) {
        scanf("%d %d", &kind[k], &v[k]);
        if (kind[k] == 1) scanf("%d", &s[k]);
    }
    parking(n, spots, q, kind, v, s, out);
    for (int k = 0; k < q; k++) printf("%d\n", out[k]);
    return 0;
}
