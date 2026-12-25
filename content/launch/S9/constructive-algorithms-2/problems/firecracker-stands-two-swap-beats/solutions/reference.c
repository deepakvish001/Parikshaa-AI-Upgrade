#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* p[i] is the rocket on stand i. Fill the two swap lists (pairs a[k], b[k]) and their sizes. */
void swap_beats(int n, const int* p, int* a1, int* b1, int* q1, int* a2, int* b2, int* q2) {
    static char seen[50005];
    static int loop[50005];
    int m1 = 0, m2 = 0;
    for (int start = 1; start <= n; start++) {
        int len = 0;
        for (int at = start; !seen[at]; at = p[at]) {
            seen[at] = 1;
            loop[len++] = at;
        }
        for (int j = 1; j < (len + 1) / 2; j++) {
            a1[m1] = loop[j];
            b1[m1++] = loop[len - j];
        }
        for (int j = 0; j < len; j++) {
            int other = ((1 - j) % len + len) % len;
            if (j < other) {
                a2[m2] = loop[j];
                b2[m2++] = loop[other];
            }
        }
    }
    *q1 = m1;
    *q2 = m2;
}

int main(void) {
    static int p[50005], a1[50005], b1[50005], a2[50005], b2[50005];
    int n, q1, q2;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 1; i <= n; i++) scanf("%d", &p[i]);
    swap_beats(n, p, a1, b1, &q1, a2, b2, &q2);
    printf("%d\n", (q1 > 0) + (q2 > 0));
    if (q1 > 0) {
        printf("%d\n", q1);
        for (int i = 0; i < q1; i++) printf("%d %d\n", a1[i], b1[i]);
    }
    if (q2 > 0) {
        printf("%d\n", q2);
        for (int i = 0; i < q2; i++) printf("%d %d\n", a2[i], b2[i]);
    }
    return 0;
}
