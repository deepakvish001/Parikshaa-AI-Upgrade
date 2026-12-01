#include <stdio.h>

static char names[50000][11];
static int order[50000];

/* Fill order[i] with the index of the name that ends up in box i after k turns in direction d. */
void rotate_roster(int n, long long k, char d, int *order) {
    int s = (int)(k % n);
    if (d == 'R') s = (n - s) % n;
    for (int i = 0; i < n; i++) order[i] = (s + i) % n;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        long long k;
        char d;
        scanf("%d %lld %c", &n, &k, &d);
        for (int i = 0; i < n; i++) scanf("%10s", names[i]);
        rotate_roster(n, k, d, order);
        for (int i = 0; i < n; i++) {
            if (i > 0) putchar(' ');
            fputs(names[order[i]], stdout);
        }
        putchar('\n');
    }
    return 0;
}
