#include <stdio.h>

#define MAX_ID 1000000

static int cnt[MAX_ID + 1];
static int ids[100000];

/* Count every badge, then return the one badge that was scanned an odd number of times. */
int odd_one_out(const int *ids, int n) {
    for (int k = 0; k < n; k++) cnt[ids[k]]++;
    for (int badge = 1; badge <= MAX_ID; badge++) {
        if (cnt[badge] % 2 == 1) return badge;
    }
    return -1;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int k = 0; k < n; k++) scanf("%d", &ids[k]);
    printf("%d\n", odd_one_out(ids, n));
    return 0;
}
