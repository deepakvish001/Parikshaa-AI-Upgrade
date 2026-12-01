#include <stdio.h>
#include <stdlib.h>

/* C has no priority queue, so this file writes a small binary max-heap on an array.
   heap[0] is the largest; the children of i are 2i+1 and 2i+2. */
static long long heap[100005];
static int sz;

static void sift_down(int i) {
    for (;;) {
        int l = 2 * i + 1, r = l + 1, big = i;
        if (l < sz && heap[l] > heap[big]) big = l;
        if (r < sz && heap[r] > heap[big]) big = r;
        if (big == i) return;
        long long tmp = heap[i];
        heap[i] = heap[big];
        heap[big] = tmp;
        i = big;
    }
}

static long long read_ll(void) {
    int c = getchar();
    while (c != EOF && (c < '0' || c > '9')) c = getchar();
    long long x = 0;
    while (c >= '0' && c <= '9') {
        x = x * 10 + (c - '0');
        c = getchar();
    }
    return x;
}

int main(void) {
    int t = (int)read_ll();
    char *out = malloc((size_t)t * 22 + 1);
    size_t pos = 0;
    for (int tc = 0; tc < t; tc++) {
        int n = (int)read_ll(), k = (int)read_ll();
        sz = n;
        for (int i = 0; i < n; i++) heap[i] = read_ll();
        for (int i = n / 2 - 1; i >= 0; i--) sift_down(i);
        for (int j = 0; j < k; j++) {
            heap[0] /= 2; /* halve the top in place, then let it sink */
            sift_down(0);
        }
        long long total = 0;
        for (int i = 0; i < n; i++) total += heap[i];
        pos += (size_t)sprintf(out + pos, "%lld\n", total);
    }
    fwrite(out, 1, pos, stdout);
    free(out);
    return 0;
}
