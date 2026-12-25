#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a[1..n] are the colour sets, question k is (l[k], r[k]). Write one count a question. */
void shade_counts(int n, const int* a, int q, const int* l, const int* r, int* answer) {
    static int head[40005], next_one[30005], best[1 << 20], tree[40005];
    for (int k = 0; k < q; k++) {
        next_one[k + 1] = head[r[k]];
        head[r[k]] = k + 1;
    }
    int shade[32], start[32], new_shade[32], new_start[32];
    int size = 0, shades = 0;
    for (int right = 1; right <= n; right++) {
        int m = 1;
        new_shade[0] = a[right];
        new_start[0] = right;
        for (int j = 0; j < size; j++) {
            int mix = shade[j] | a[right];
            if (mix != new_shade[m - 1]) {
                new_shade[m] = mix;
                new_start[m++] = start[j];
            }
        }
        size = m;
        for (int j = 0; j < size; j++) {
            shade[j] = new_shade[j];
            start[j] = new_start[j];
            int old = best[shade[j]];
            if (start[j] <= old) continue;
            best[shade[j]] = start[j];
            if (old > 0) {
                for (int i = old; i <= n; i += i & -i) tree[i]--;
            } else {
                shades++;
            }
            for (int i = start[j]; i <= n; i += i & -i) tree[i]++;
        }
        for (int e = head[right]; e > 0; e = next_one[e]) {
            int total = shades;
            for (int i = l[e - 1] - 1; i > 0; i &= i - 1) total -= tree[i];
            answer[e - 1] = total;
        }
    }
}

int main(void) {
    static int a[40005], l[30005], r[30005], answer[30005];
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 1; i <= n; i++) scanf("%d", &a[i]);
    for (int k = 0; k < q; k++) scanf("%d %d", &l[k], &r[k]);
    shade_counts(n, a, q, l, r, answer);
    for (int k = 0; k < q; k++) printf("%d\n", answer[k]);
    return 0;
}
