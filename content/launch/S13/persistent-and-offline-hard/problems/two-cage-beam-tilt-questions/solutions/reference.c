#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef unsigned long long Mask;

static int side;          /* the number of legal tilts, 2k + 1 */
static Mask* reach_;      /* reach_[p * side + s]: the tilts at the cut joined with tilt s at point p */

static void step_to(int from, int to, int weight) {
    const Mask* a = reach_ + (size_t)from * side;
    Mask* b = reach_ + (size_t)to * side;
    for (int s = 0; s < side; s++) {
        Mask m = 0;
        if (s >= weight) m |= a[s - weight];
        if (s + weight < side) m |= a[s + weight];
        b[s] = m;
    }
}

/* ids[from..to-1] are the plans that lie inside the points lo..hi */
static void solve(int lo, int hi, int from, int to, int* ids, int* spare, int k, const int* w, const int (*plans)[3], int* answer) {
    if (from >= to) return;
    int cut = (lo + hi) / 2;
    int a = from, b = 0;
    for (int s = 0; s < side; s++) reach_[(size_t)cut * side + s] = 1ULL << s;
    for (int p = cut - 1; p >= lo; p--) step_to(p + 1, p, w[p]);
    for (int p = cut + 1; p <= hi; p++) step_to(p - 1, p, w[p - 1]);
    for (int i = from; i < to; i++) {
        int j = ids[i];
        if (plans[j][1] < cut) {
            ids[a++] = j;
        } else if (plans[j][0] - 1 > cut) {
            spare[b++] = j;
        } else {
            Mask start = reach_[(size_t)(plans[j][0] - 1) * side + plans[j][2] + k];
            const Mask* finish = reach_ + (size_t)plans[j][1] * side;
            for (int d = 0; d <= k && answer[j] < 0; d++) {
                if ((finish[k + d] & start) || (finish[k - d] & start)) answer[j] = d;
            }
        }
    }
    for (int i = 0; i < b; i++) ids[a + i] = spare[i];
    solve(lo, cut - 1, from, a, ids, spare, k, w, plans, answer);
    solve(cut + 1, hi, a, a + b, ids, spare, k, w, plans, answer);
}

/* w[0..n-1] are the weights, plans[j] is {l, r, x}. Fills answer[0..q-1]. */
void smallest_tilt(int n, int q, int k, const int* w, const int (*plans)[3], int* answer) {
    side = 2 * k + 1;
    reach_ = (Mask*)malloc((size_t)(n + 1) * side * sizeof(Mask));
    int* ids = (int*)malloc(q * sizeof(int));
    int* spare = (int*)malloc(q * sizeof(int));
    for (int j = 0; j < q; j++) {
        ids[j] = j;
        answer[j] = -1;
    }
    solve(0, n, 0, q, ids, spare, k, w, plans, answer);
    free(reach_);
    free(ids);
    free(spare);
}

int main(void) {
    int n, q, k;
    if (scanf("%d %d %d", &n, &q, &k) != 3) return 0;
    int* w = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &w[i]);
    int (*plans)[3] = malloc(q * sizeof(*plans));
    for (int j = 0; j < q; j++) scanf("%d %d %d", &plans[j][0], &plans[j][1], &plans[j][2]);
    int* answer = (int*)malloc(q * sizeof(int));
    smallest_tilt(n, q, k, w, (const int (*)[3])plans, answer);
    for (int j = 0; j < q; j++) printf("%d\n", answer[j]);
    return 0;
}
