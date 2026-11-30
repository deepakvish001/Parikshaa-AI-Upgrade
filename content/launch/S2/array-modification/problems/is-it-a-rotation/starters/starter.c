#include <stdio.h>

static int a[2000], b[2000];

/* Return 1 if b is a rotated left by k: b[i] == a[(i + k) % n] for every i. */
int matches_at(const int *a, const int *b, int n, int k) {
    /* TODO: your code here */
    return 0;
}

/* Return the smallest k >= 0 with b = a rotated left by k, or -1 if there is none.
   Tip: try every k with matches_at. */
int find_rotation(const int *a, const int *b, int n) {
    /* TODO: your code here */
    return -1;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        scanf("%d", &n);
        for (int i = 0; i < n; i++) scanf("%d", &a[i]);
        for (int i = 0; i < n; i++) scanf("%d", &b[i]);
        int k = find_rotation(a, b, n);
        if (k == -1) printf("NO\n");
        else printf("YES %d\n", k);
    }
    return 0;
}
