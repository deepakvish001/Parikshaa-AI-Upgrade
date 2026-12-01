#include <stdio.h>

/* Print the year before y and the year after y with all digits different (-1 if none). */
void solve(int y) {
    /* TODO */
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int y;
        if (scanf("%d", &y) != 1) return 0;
        solve(y);
    }
    return 0;
}
