#include <stdio.h>
#include <stdlib.h>

/* The prefix value pre = good - bad stays between -n and n, so a plain array indexed by
   pre + n + 1 replaces the hash map. firstAt[v] = n + 5 means "not seen yet". */
int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char *s = malloc((size_t)n + 2);
    scanf("%s", s);
    int size = 2 * n + 3, off = n + 1;
    int *firstAt = malloc(sizeof(int) * (size_t)size);
    for (int v = 0; v < size; v++) firstAt[v] = n + 5;
    firstAt[0 + off] = -1;   /* the empty prefix */
    int pre = 0, best = 0;
    for (int i = 0; i < n; i++) {
        pre += (s[i] == 'G') ? 1 : -1;
        if (pre > 0) {
            best = i + 1;
        } else if (firstAt[pre - 1 + off] != n + 5) {
            int len = i - firstAt[pre - 1 + off];
            if (len > best) best = len;
        }
        if (firstAt[pre + off] == n + 5) firstAt[pre + off] = i;
    }
    printf("%d\n", best);
    free(s);
    free(firstAt);
    return 0;
}
