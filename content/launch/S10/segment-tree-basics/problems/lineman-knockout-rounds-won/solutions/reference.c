#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* events: q rows of {type, p, x}. Writes the type 2 answers into out and returns how many. */
int rounds_won(int n, const int* score, int q, const int* events, int* out) {
    int* top = (int*)calloc(2 * n, sizeof(int));
    for (int i = 0; i < n; i++) top[n + i] = score[i];
    for (int v = n - 1; v > 0; v--) top[v] = top[2 * v] > top[2 * v + 1] ? top[2 * v] : top[2 * v + 1];
    int count = 0;
    for (int i = 0; i < q; i++) {
        const int* e = events + 3 * i;
        int v = n + e[1] - 1;
        if (e[0] == 1) {
            top[v] = e[2];
            for (v /= 2; v > 0; v /= 2) top[v] = top[2 * v] > top[2 * v + 1] ? top[2 * v] : top[2 * v + 1];
            continue;
        }
        int mine = top[v], wins = 0;
        while (v > 1) {
            int other = top[v ^ 1];
            if (other > mine || (other == mine && v % 2 == 1)) break;
            wins++;
            v /= 2;
        }
        out[count++] = wins;
    }
    free(top);
    return count;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* score = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &score[i]);
    int* events = (int*)malloc(3 * q * sizeof(int));
    for (int i = 0; i < 3 * q; i++) scanf("%d", &events[i]);
    int* out = (int*)malloc(q * sizeof(int));
    int count = rounds_won(n, score, q, events, out);
    for (int i = 0; i < count; i++) printf("%d\n", out[i]);
    return 0;
}
