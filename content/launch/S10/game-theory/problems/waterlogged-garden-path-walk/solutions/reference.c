#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* path[0..n] has '.' and '#'. Return the smallest winning first move, or 0. */
int shortest_win(int n, int k, const char* path) {
    int last = 0;
    for (int x = 1; x < n; x++) {
        if (path[x] == '.' && x - last > k) last = x;
    }
    return n - last <= k ? n - last : 0;
}

int main(void) {
    int n, k;
    static char path[500005];
    if (scanf("%d %d %500001s", &n, &k, path) != 3) return 0;
    printf("%d\n", shortest_win(n, k, path));
    return 0;
}
