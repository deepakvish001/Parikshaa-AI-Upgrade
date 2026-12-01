#include <stdio.h>
#include <stdlib.h>

/* nxt[i] is the station after station i; 0 means the line ends.
   pa walks line A and then line B; pb walks line B and then line A.
   Both walk lenA + lenB stations in total, so they reach the junction (or the end) together. */
int first_common(const int *nxt, int a, int b) {
    int pa = a, pb = b;
    while (pa != pb) {
        pa = (pa != 0) ? nxt[pa] : b;
        pb = (pb != 0) ? nxt[pb] : a;
    }
    return pa == 0 ? -1 : pa;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, a, b;
        scanf("%d %d %d", &n, &a, &b);
        int *nxt = malloc(sizeof(int) * (n + 1));
        nxt[0] = 0;
        int code;
        /* The station codes are read but never compared: two stations can share a code. */
        for (int i = 1; i <= n; i++) scanf("%d", &code);
        for (int i = 1; i <= n; i++) scanf("%d", &nxt[i]);
        printf("%d\n", first_common(nxt, a, b));
        free(nxt);
    }
    return 0;
}
