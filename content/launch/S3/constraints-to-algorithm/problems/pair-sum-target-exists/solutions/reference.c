#include <stdio.h>

#define MAX_V 1000000

static char seen[MAX_V + 1];

int main(void) {
    int n, target;
    if (scanf("%d %d", &n, &target) != 2) return 0;
    int found = 0;
    for (int i = 0; i < n; i++) {
        int x;
        if (scanf("%d", &x) != 1) return 0;
        int need = target - x;
        if (need >= 0 && need <= MAX_V && seen[need]) found = 1;
        seen[x] = 1;
    }
    printf(found ? "YES\n" : "NO\n");
    return 0;
}
