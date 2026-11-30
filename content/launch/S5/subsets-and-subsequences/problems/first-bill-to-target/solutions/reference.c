#include <stdio.h>

/* Returns 1 if the notes a[i..n-1] can add to sum and reach exactly k.
   cur[0..*len-1] holds the 1-based indices taken so far. On 1, cur is left holding the answer. */
int find_first(const int *a, int n, int i, int sum, int k, int *cur, int *len) {
    if (i == n) return sum == k;
    /* Take note i first. */
    cur[(*len)++] = i + 1;
    if (find_first(a, n, i + 1, sum + a[i], k, cur, len)) return 1;
    /* Taking it did not work: undo, then try skipping it. */
    (*len)--;
    return find_first(a, n, i + 1, sum, k, cur, len);
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, k, a[20], cur[20], len = 0;
        scanf("%d %d", &n, &k);
        for (int j = 0; j < n; j++) scanf("%d", &a[j]);
        if (find_first(a, n, 0, 0, k, cur, &len)) {
            for (int j = 0; j < len; j++) printf(j ? " %d" : "%d", cur[j]);
            printf("\n");
        } else {
            printf("-1\n");
        }
    }
    return 0;
}
