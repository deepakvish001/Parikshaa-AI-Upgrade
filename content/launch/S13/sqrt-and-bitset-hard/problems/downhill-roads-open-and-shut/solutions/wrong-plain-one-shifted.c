#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* roads[i] = {a, b} is road i + 1; a call is {1, e, 0} or {2, u, v}. Writes 1 or 0 for each question, returns how many. */
int can_drive(int n, int m, int (*roads)[2], int q, int (*calls)[3], int* answers) {
    int* first = (int*)calloc(n + 2, sizeof(int));
    int* fill = (int*)calloc(n + 2, sizeof(int));
    int* order = (int*)malloc(m * sizeof(int));
    char* opened = (char*)malloc(m);
    unsigned long long* when = (unsigned long long*)malloc(m * sizeof(unsigned long long));
    unsigned long long* reach = (unsigned long long*)malloc((n + 1) * sizeof(unsigned long long));
    for (int e = 0; e < m; e++) first[roads[e][0] + 1]++;
    for (int a = 1; a <= n + 1; a++) first[a] += first[a - 1];
    memcpy(fill, first, (n + 2) * sizeof(int));
    for (int e = 0; e < m; e++) order[fill[roads[e][0]]++] = e;
    memset(opened, 1, m);
    int done = 0, at = 0;
    while (at < q) {
        int goals[64], asked = 0;
        for (int e = 0; e < m; e++) when[e] = opened[e] ? ~0ULL : 0;
        memset(reach, 0, (n + 1) * sizeof(unsigned long long));
        while (at < q && asked < 64) {
            const int* call = calls[at++];
            if (call[0] == 1) {
                opened[call[1] - 1] ^= 1;
                when[call[1] - 1] ^= ~0ULL << asked;
            } else {
                reach[call[1]] |= 1 << (asked & 31);
                goals[asked++] = call[2];
            }
        }
        for (int a = 1; a <= n; a++) {
            if (!reach[a]) continue;
            for (int i = first[a]; i < first[a + 1]; i++) {
                int e = order[i];
                reach[roads[e][1]] |= reach[a] & when[e];
            }
        }
        for (int i = 0; i < asked; i++) answers[done++] = reach[goals[i]] >> i & 1;
    }
    free(first); free(fill); free(order); free(opened); free(when); free(reach);
    return done;
}

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    int (*roads)[2] = malloc((size_t)m * sizeof(*roads));
    for (int e = 0; e < m; e++) scanf("%d %d", &roads[e][0], &roads[e][1]);
    int (*calls)[3] = calloc(q, sizeof(*calls));
    for (int i = 0; i < q; i++) {
        scanf("%d %d", &calls[i][0], &calls[i][1]);
        if (calls[i][0] == 2) scanf("%d", &calls[i][2]);
    }
    int* answers = (int*)malloc(q * sizeof(int));
    int done = can_drive(n, m, roads, q, calls, answers);
    for (int i = 0; i < done; i++) puts(answers[i] ? "YES" : "NO");
    free(roads); free(calls); free(answers);
    return 0;
}
