#include <stdio.h>

#define MAXV 1000

static int a[2000];
static int cnt[MAXV + 1];

/* 1 if all n values are different, else 0. Resets only the boxes it used. */
int all_distinct(const int *a, int n) {
    int ok = 1;
    for (int i = 0; i < n; i++) {
        int x = a[i];
        cnt[x]++;
        if (cnt[x] == 2) ok = 0;
    }
    for (int i = 0; i < n; i++) cnt[a[i]] = 0;
    return ok;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        scanf("%d", &n);
        for (int i = 0; i < n; i++) scanf("%d", &a[i]);
        puts(all_distinct(a, n) ? "YES" : "NO");
    }
    return 0;
}
