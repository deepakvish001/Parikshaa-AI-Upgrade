#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Greedy from the left: the leftmost dark diya can only be fixed by a press that starts at it.
   Presses never need to repeat (two presses on the same block cancel), and their order does not
   matter. q[head..tail) holds the starts of the presses that still cover the current diya. */
long long fewest_flips(const char *s, int n, int k) {
    int *q = malloc(sizeof(int) * (n > 0 ? n : 1));
    int head = 0, tail = 0;
    long long presses = 0;
    for (int i = 0; i < n; i++) {
        if (tail > head && q[head] + k <= i) head++;
        int lit = (s[i] == '1') != ((tail - head) % 2 == 1);
        if (!lit) {
            if (i + k > n) {
                free(q);
                return -1;
            }
            q[tail++] = i;
            presses++;
        }
    }
    free(q);
    return presses;
}

static char buf[200005];

int main(void) {
    int n, k;
    if (scanf("%d %d %200004s", &n, &k, buf) != 3) return 0;
    printf("%lld\n", fewest_flips(buf, n, k));
    return 0;
}
