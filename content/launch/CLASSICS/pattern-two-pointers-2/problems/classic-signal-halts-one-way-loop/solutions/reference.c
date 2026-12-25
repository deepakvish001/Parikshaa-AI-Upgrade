#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Next halt of the walk from x, or -1 if the walk has to stop there. */
static int jump_from(const int* step, int n, int x, int forward) {
    if (x < 0) return -1;
    int y = ((x + step[x]) % n + n) % n;
    if (y == x || step[y] == 0 || (step[y] > 0) != forward) return -1;
    return y;
}
int has_one_way_loop(int* step, int n) {
    for (int i = 0; i < n; i++) {
        if (step[i] == 0) continue;
        int forward = step[i] > 0;
        int slow = i, fast = i;
        while (1) {
            slow = jump_from(step, n, slow, forward);
            fast = jump_from(step, n, jump_from(step, n, fast, forward), forward);
            if (slow < 0 || fast < 0) break;
            if (slow == fast) return 1;
        }
        int x = i;
        while (step[x] != 0 && (step[x] > 0) == forward) {
            int y = ((x + step[x]) % n + n) % n;
            step[x] = 0;
            x = y;
        }
    }
    return 0;
}

int main(void) {
    static int step[100005];
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        if (scanf("%d", &n) != 1) return 0;
        for (int i = 0; i < n; i++) scanf("%d", &step[i]);
        puts(has_one_way_loop(step, n) ? "YES" : "NO");
    }
    return 0;
}
