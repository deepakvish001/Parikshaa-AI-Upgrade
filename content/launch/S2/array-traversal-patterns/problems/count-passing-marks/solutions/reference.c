#include <stdio.h>

static int a[100000];

/* A fresh counter for every call, so every test case starts from 0. */
int count_passing(const int *a, int n, int p) {
    int count = 0;
    for (int i = 0; i < n; i++) {
        if (a[i] >= p) count++;
    }
    return count;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, p;
        scanf("%d %d", &n, &p);
        for (int i = 0; i < n; i++) scanf("%d", &a[i]);
        printf("%d\n", count_passing(a, n, p));
    }
    return 0;
}
