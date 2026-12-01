#include <stdio.h>

static int a[2000], b[2000];

/* Is b equal to a rotated left by k? Check b[i] == a[(i + k) % n] box by box. */
int matches_at(const int *a, const int *b, int n, int k) {
    for (int i = 0; i < n; i++) {
        if (b[i] != a[(i + k) % n])
            return 0;
    }
    return 1;
}

/* The smallest k >= 0 with b = a rotated left by k, or -1 if there is none. */
int find_rotation(const int *a, const int *b, int n) {
    for (int k = 0; k < n; k++) {
        if (matches_at(a, b, n, k)) return k;
    }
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
