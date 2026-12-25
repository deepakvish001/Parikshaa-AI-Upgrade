#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int L[1400005], R[1400005], num[1400005];
static int used = 1;

static int add(int old, int lo, int hi, int pos, int step) {
    int node = used++;
    L[node] = L[old];
    R[node] = R[old];
    num[node] = num[old] + step;
    if (lo < hi) {
        int mid = (lo + hi) / 2;
        if (pos <= mid) L[node] = add(L[old], lo, mid, pos, step);
        else R[node] = add(R[old], mid + 1, hi, pos, step);
    }
    return node;
}
/* Writes the slip number of every question into out. */
void regular_slip(int n, const int* a, int q, const int* l, const int* k, int* out) {
    int* after = (int*)calloc(n + 2, sizeof(int));
    int* seen = (int*)calloc(n + 1, sizeof(int));
    int* root = (int*)calloc(n + 2, sizeof(int));
    used = 1;
    for (int i = n; i >= 1; i--) {
        int reader = a[i - 1];
        int second = after[i] = seen[reader];
        seen[reader] = i;
        int version = root[i + 1];
        if (second) {
            version = add(version, 1, n, second, 1);
            if (after[second]) version = add(version, 1, n, after[second], -1);
        }
        root[i] = version;
    }
    for (int i = 0; i < q; i++) {
        int node = root[l[i]], need = k[i];
        if (num[node] < need) {
            out[i] = -1;
            continue;
        }
        int lo = 1, hi = n;
        while (lo < hi) {
            int mid = (lo + hi) / 2, here = num[L[node]];
            if (need <= here) {
                node = L[node], hi = mid;
            } else {
                need -= here;
                node = R[node], lo = mid + 1;
            }
        }
        out[i] = lo;
    }
    free(after);
    free(seen);
    free(root);
}

int main(void) {
    static int a[40005], l[30005], k[30005], out[30005];
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < q; i++) scanf("%d %d", &l[i], &k[i]);
    regular_slip(n, a, q, l, k, out);
    for (int i = 0; i < q; i++) printf("%d\n", out[i]);
    return 0;
}
