#include <stdio.h>

/* The contest template: a loop over the t garlands and 1 solve() per garland.
   Whatever you keep between garlands must be reset after each one. */
void solve(void) {
    /* TODO: read n and the n kinds; print the total thread length of this garland */
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) solve();
    return 0;
}
