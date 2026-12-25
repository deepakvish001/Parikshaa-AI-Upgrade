#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* ql[i], qr[i] are the i-th clipping, 1-based. Write one length for each into out. */
void clipping_openings(const char* p, const char* t, int q, const int* ql, const int* qr, int* out) {
    int m = strlen(p), n = strlen(t);
    int* pi = (int*)calloc(m + 1, sizeof(int));
    int* state = (int*)malloc(n * sizeof(int));
    int k = 0;
    for (int i = 1; i < m; i++) {
        while (k > 0 && p[i] != p[k]) k = pi[k];
        if (p[i] == p[k]) k++;
        pi[i + 1] = k;
    }
    k = 0;
    for (int i = 0; i < n; i++) {
        if (k == m) k = pi[k];
        while (k > 0 && t[i] != p[k]) k = pi[k];
        if (t[i] == p[k]) k++;
        state[i] = k;
    }
    for (int j = 0; j < q; j++) {
        int lim = qr[j] - ql[j] + 1;
        k = state[qr[j] - 1];
        while (k > lim) {
            int d = k - pi[k];
            if (2 * d <= k) {
                int low = d + k % d;
                if (lim >= low) k -= (k - lim + d - 1) / d * d;
                else k = pi[low];
            } else {
                k = pi[k];
            }
        }
        out[j] = k;
    }
    free(pi);
    free(state);
}

static char P[100005], T[100005];
static int L[50005], R[50005], OUT[50005];

int main(void) {
    int q;
    if (scanf("%100000s %100000s %d", P, T, &q) != 3) return 0;
    for (int i = 0; i < q; i++) scanf("%d %d", &L[i], &R[i]);
    clipping_openings(P, T, q, L, R, OUT);
    for (int i = 0; i < q; i++) printf("%d ", OUT[i]);
    printf("\n");
    return 0;
}
