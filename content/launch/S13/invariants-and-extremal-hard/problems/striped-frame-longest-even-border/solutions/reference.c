#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int big[17][50001], small[17][50001], odds[50001];
static long long total[50001];

static int level_of(int len) {
    int k = 0;
    while ((2 << k) <= len) k++;
    return k;
}

static int longest(const int* a, int l, int r) {
    int k = level_of(r - l), p = big[k][l], q = big[k][r - (1 << k)];
    return a[p] >= a[q] ? p : q;
}

/* Query j is l[j]..r[j] (1-based). Writes the q answers into answer, 0 when there is no frame. */
void even_frames(int n, const int* a, int q, const int* l, const int* r, long long* answer) {
    for (int i = 0; i < n; i++) {
        total[i + 1] = total[i] + a[i];
        odds[i + 1] = odds[i] + (a[i] & 1);
        big[0][i] = i;
        small[0][i] = a[i] & 1 ? a[i] : 2000000001;
    }
    for (int k = 1; (1 << k) <= n; k++) {
        int half = 1 << (k - 1);
        for (int i = 0; i + 2 * half <= n; i++) {
            int p = big[k - 1][i], s = big[k - 1][i + half];
            big[k][i] = a[p] >= a[s] ? p : s;
            int x = small[k - 1][i], y = small[k - 1][i + half];
            small[k][i] = x < y ? x : y;
        }
    }
    static int parts[200][3];
    for (int j = 0; j < q; j++) {
        int from = l[j] - 1, to = r[j], k = level_of(to - from), held = 1;
        int x = small[k][from], y = small[k][to - (1 << k)], odd = x < y ? x : y;
        long long length = total[to] - total[from];
        int odd_left = odds[to] - odds[from];
        parts[0][0] = longest(a, from, to);
        parts[0][1] = from;
        parts[0][2] = to;
        answer[j] = 0;
        while (held > 0) {
            int at = 0;
            for (int i = 1; i < held; i++) {
                if (a[parts[i][0]] > a[parts[at][0]]) at = i;
            }
            int p = parts[at][0];
            from = parts[at][1];
            to = parts[at][2];
            long long top = a[p], cut = length & 1 ? odd : 0;
            if (top < length - top - cut && !(cut == top && odd_left == 1)) {
                answer[j] = length - cut;
                break;
            }
            length -= top;
            odd_left -= top & 1;
            held--;
            for (int i = 0; i < 3; i++) parts[at][i] = parts[held][i];
            if (from < p) {
                parts[held][0] = longest(a, from, p);
                parts[held][1] = from;
                parts[held++][2] = p;
            }
            if (p + 1 < to) {
                parts[held][0] = longest(a, p + 1, to);
                parts[held][1] = p + 1;
                parts[held++][2] = to;
            }
        }
    }
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    int* l = (int*)malloc(q * sizeof(int));
    int* r = (int*)malloc(q * sizeof(int));
    long long* answer = (long long*)malloc(q * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int j = 0; j < q; j++) scanf("%d %d", &l[j], &r[j]);
    even_frames(n, a, q, l, r, answer);
    for (int j = 0; j < q; j++) printf("%lld\n", answer[j]);
    free(a);
    free(l);
    free(r);
    free(answer);
    return 0;
}
