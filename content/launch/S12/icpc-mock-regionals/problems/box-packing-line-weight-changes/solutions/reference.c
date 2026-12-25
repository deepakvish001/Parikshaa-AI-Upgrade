#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int boxes[1 << 17][11], after_of[1 << 17][11], cap;

static void leaf(int i, int x) {
    for (int s = 0; s <= cap; s++) {
        int fits = s && s + x <= cap;
        boxes[i][s] = fits ? 0 : 1;
        after_of[i][s] = fits ? s + x : x;
    }
}

static void pull(int i) {
    for (int s = 0; s <= cap; s++) {
        int mid = after_of[2 * i][s];
        boxes[i][s] = boxes[2 * i][s] + boxes[2 * i + 1][mid];
        after_of[i][s] = after_of[2 * i + 1][mid];
    }
}

/* queries holds q triples (kind, a, b). Writes the answers into out and returns how many. */
int run_packer(int C, int n, const int* w, int q, const int* queries, int* out) {
    cap = C;
    int size = 1;
    while (size < n) size *= 2;
    for (int i = 0; i < 2 * size; i++)
        for (int s = 0; s <= C; s++) boxes[i][s] = 0, after_of[i][s] = s;
    for (int i = 0; i < n; i++) leaf(size + i, w[i]);
    for (int i = size - 1; i > 0; i--) pull(i);
    int made = 0;
    for (int t = 0; t < q; t++) {
        int kind = queries[3 * t], a = queries[3 * t + 1], b = queries[3 * t + 2];
        if (kind == 1) {
            leaf(size + a - 1, b);
            for (int i = (size + a - 1) / 2; i; i /= 2) pull(i);
            continue;
        }
        int left[64], right[32], nl = 0, nr = 0;
        for (int low = size + a - 1, high = size + (kind == 2 ? b : n); low < high; low /= 2, high /= 2) {
            if (low & 1) left[nl++] = low++;
            if (high & 1) right[nr++] = --high;
        }
        while (nr > 0) left[nl++] = right[--nr];
        int used = 0, s = 0, found = -1;
        for (int j = 0; j < nl; j++) {
            int node = left[j];
            if (kind == 3 && used + boxes[node][s] >= b) {
                while (node < size) {
                    node *= 2;
                    if (used + boxes[node][s] < b) {
                        used += boxes[node][s];
                        s = after_of[node][s];
                        node++;
                    }
                }
                found = node - size + 1;
                break;
            }
            used += boxes[node][s];
            s = after_of[node][s];
        }
        out[made++] = kind == 2 ? used : found;
    }
    return made;
}

int main(void) {
    static int w[50005], queries[90005], out[30005];
    int n, q, C;
    if (scanf("%d %d %d", &n, &q, &C) != 3) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &w[i]);
    for (int i = 0; i < 3 * q; i++) scanf("%d", &queries[i]);
    int made = run_packer(C, n, w, q, queries, out);
    for (int i = 0; i < made; i++) printf("%s%d", i ? " " : "", out[i]);
    printf("\n");
    return 0;
}
