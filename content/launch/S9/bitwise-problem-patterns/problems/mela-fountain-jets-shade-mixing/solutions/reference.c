#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a[i] is the starting shade of jet i + 1. Write the shades after t seconds into shades. */
void final_shades(int n, int s, long long t, const int* a, int* shades) {
    for (int i = 0; i < n; i++) shades[i] = a[i];
    for (long long reach = s; t > 0 && reach < n; t >>= 1, reach *= 2) {
        if (t & 1) {
            for (int i = n - 1; i >= reach; i--) shades[i] ^= shades[i - reach];
        }
    }
}

int main(void) {
    static int a[70000], shades[70000];
    int n, s;
    long long t;
    if (scanf("%d %d %lld", &n, &s, &t) != 3) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    final_shades(n, s, t, a, shades);
    for (int i = 0; i < n; i++) printf(i ? " %d" : "%d", shades[i]);
    printf("\n");
    return 0;
}
