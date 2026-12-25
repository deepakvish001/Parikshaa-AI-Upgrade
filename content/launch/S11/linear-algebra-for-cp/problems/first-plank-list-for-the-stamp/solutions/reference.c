#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int basis[30], stamp[30];

static int reachable(int x, int after) {
    while (x) {
        int b = 31 - __builtin_clz(x);
        if (stamp[b] <= after) return 0;
        x ^= basis[b];
    }
    return 1;
}

/* Writes the plank numbers into out and returns how many, or -1 when no set works. */
int first_plank_list(int n, const int* marks, int target, int* out) {
    for (int i = 1; i <= n; i++) {
        int v = marks[i - 1], at = i;
        while (v) {
            int b = 31 - __builtin_clz(v);
            if (stamp[b] < at) {
                int t = basis[b];
                basis[b] = v;
                v = t;
                t = stamp[b];
                stamp[b] = at;
                at = t;
                if (!at) break;
            }
            v ^= basis[b];
        }
    }
    if (!reachable(target, 0)) return -1;
    int k = 0, rest = target;
    for (int i = 1; i <= n && rest; i++) {
        if (reachable(rest ^ marks[i - 1], i)) {
            out[k++] = i;
            rest ^= marks[i - 1];
        }
    }
    return k;
}

int main(void) {
    static char space[1 << 16];
    setvbuf(stdout, space, _IOFBF, sizeof(space));
    static int marks[80000], out[80000];
    int n, target;
    if (scanf("%d %d", &n, &target) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &marks[i]);
    int k = first_plank_list(n, marks, target, out);
    printf("%d", k);
    for (int i = 0; i < k; i++) printf(" %d", out[i]);
    printf("\n");
    return 0;
}
