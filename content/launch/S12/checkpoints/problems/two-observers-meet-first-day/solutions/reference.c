#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* nxt[0] is not used; offices are 1..n. Writes one day per question into answers. */
void first_meeting(int n, const int* nxt, int q, const int* s, const int* t, int* answers) {
    int* up = (int*)malloc(16 * (size_t)(n + 1) * sizeof(int));
    for (int x = 0; x <= n; x++) up[x] = nxt[x];
    for (int j = 1; j < 16; j++) {
        int* half = up + (size_t)(j - 1) * (n + 1);
        for (int x = 0; x <= n; x++) half[n + 1 + x] = half[half[x]];
    }
    for (int i = 0; i < q; i++) {
        int a = s[i], b = t[i], day = 0;
        if (a == b) {
            answers[i] = 0;
            continue;
        }
        for (int j = 15; j >= 0; j--) {
            const int* table = up + (size_t)j * (n + 1);
            if (table[a] != table[b]) {
                a = table[a];
                b = table[b];
                day += 1 << j;
            }
        }
        answers[i] = nxt[a] == nxt[b] ? day + 1 : -1;
    }
    free(up);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* nxt = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &nxt[i]);
    int* s = (int*)malloc(q * sizeof(int));
    int* t = (int*)malloc(q * sizeof(int));
    int* answers = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < q; i++) scanf("%d %d", &s[i], &t[i]);
    first_meeting(n, nxt, q, s, t, answers);
    for (int i = 0; i < q; i++) printf("%d\n", answers[i]);
    free(nxt);
    free(s);
    free(t);
    free(answers);
    return 0;
}
