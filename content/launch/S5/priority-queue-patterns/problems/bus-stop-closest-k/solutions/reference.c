#include <stdio.h>
#include <stdlib.h>

/* A max-heap of the k closest so far, stored in an array. A student is "bigger" when
   the distance is bigger, or the distance is equal and the roll number is bigger. */
static long long *hd;
static int *hr;
static int hn = 0;

static int bigger(int a, int b) {
    if (hd[a] != hd[b]) return hd[a] > hd[b];
    return hr[a] > hr[b];
}

static void swap_at(int a, int b) {
    long long td = hd[a]; hd[a] = hd[b]; hd[b] = td;
    int tr = hr[a]; hr[a] = hr[b]; hr[b] = tr;
}

static void heap_push(long long d, int roll) {
    int i = hn++;
    hd[i] = d; hr[i] = roll;
    while (i > 0 && bigger(i, (i - 1) / 2)) { swap_at(i, (i - 1) / 2); i = (i - 1) / 2; }
}

static void heap_pop(void) {
    hn--;
    hd[0] = hd[hn]; hr[0] = hr[hn];
    int i = 0;
    for (;;) {
        int l = 2 * i + 1, r = l + 1, best = i;
        if (l < hn && bigger(l, best)) best = l;
        if (r < hn && bigger(r, best)) best = r;
        if (best == i) break;
        swap_at(i, best);
        i = best;
    }
}

/* Fills ans[0..k-1] with the k closest roll numbers, closest first. */
void closest_k(const long long *h, int n, long long T, int k, int *ans) {
    hd = malloc(sizeof(long long) * (k + 1));
    hr = malloc(sizeof(int) * (k + 1));
    hn = 0;
    for (int i = 0; i < n; i++) {
        long long d = llabs(h[i] - T); /* up to 3 * 10^9: needs 64 bits */
        heap_push(d, i + 1);
        if (hn > k) heap_pop();
    }
    for (int j = hn - 1; j >= 0; j--) {
        ans[j] = hr[0];
        heap_pop();
    }
    free(hd);
    free(hr);
}

int main(void) {
    int n, k;
    long long T;
    if (scanf("%d %d %lld", &n, &k, &T) != 3) return 0;
    long long *h = malloc(sizeof(long long) * n);
    for (int i = 0; i < n; i++) scanf("%lld", &h[i]);
    int *ans = malloc(sizeof(int) * k);
    closest_k(h, n, T, k, ans);
    for (int j = 0; j < k; j++) printf(j ? " %d" : "%d", ans[j]);
    printf("\n");
    free(h);
    free(ans);
    return 0;
}
