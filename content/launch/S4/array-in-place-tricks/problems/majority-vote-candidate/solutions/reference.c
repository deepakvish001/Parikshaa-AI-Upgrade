#include <stdio.h>

static int v[200000];

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &v[i]);
    /* Pass 1 (Boyer-Moore vote): a majority, if any, survives the cancelling. */
    int cand = 0, count = 0;
    for (int i = 0; i < n; i++) {
        if (count == 0) {
            cand = v[i];
            count = 1;
        } else if (v[i] == cand) {
            count++;
        } else {
            count--;
        }
    }
    /* Pass 2 (verify): count the survivor's real votes. */
    int votes = 0;
    for (int i = 0; i < n; i++)
        if (v[i] == cand) votes++;
    printf("%d\n", (2LL * votes > n) ? cand : -1);
    return 0;
}
