#include <stdio.h>

/* Pair i with its mirror j = n - 1 - i; a differing pair gets the smaller letter on both sides. */
static char t[200005];

int main(void) {
    int n;
    if (scanf("%d %200004s", &n, t) != 2) return 0;
    int changes = 0;
    for (int i = 0; i < n / 2; i++) {
        int j = n - 1 - i;
        if (t[i] != t[j]) {
            char c = t[i] < t[j] ? t[i] : t[j];
            t[i] = c;
            t[j] = c;
            changes++;
        }
    }
    printf("%d\n%s\n", changes, t);
    return 0;
}
