#include <stdio.h>

#define OFFSET 1000

static int a[100000];
static int cnt[2 * OFFSET + 1];

/* Fill cnt so that cnt[x + OFFSET] is how many times x appears. */
void count_with_offset(const int *a, int n, int *cnt) {
    for (int b = 0; b <= 2 * OFFSET; b++) cnt[b] = 0;
    for (int i = 0; i < n; i++) {
        int x = a[i];
        cnt[x + OFFSET]++;
    }
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    count_with_offset(a, n, cnt);
    for (int b = 0; b <= 2 * OFFSET; b++) {
        if (cnt[b] > 0) printf("%d %d\n", b - OFFSET, cnt[b]);
    }
    return 0;
}
