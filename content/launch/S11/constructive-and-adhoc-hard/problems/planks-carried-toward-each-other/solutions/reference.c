#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the number of moves and writes the lines, or -1 if e cannot be reached from c.
   from_left, from_right and steps have room for 200000 lines. */
long long carry_planks(int n, const int* c, const int* e, int* from_left, int* from_right, int* steps, int* lines) {
    int total = 0, wanted = 0;
    *lines = 0;
    for (int i = 0; i < n; i++) {
        total += c[i];
        wanted += e[i];
    }
    if (total != wanted) return -1;
    int* have = (int*)malloc((total + 1) * sizeof(int));
    int* want = (int*)malloc((total + 1) * sizeof(int));
    int* at = (int*)malloc((total + 1) * sizeof(int));
    int* left = (int*)malloc((total + 1) * sizeof(int));
    for (int i = 0, a = 0, b = 0; i < n; i++) {
        for (int k = 0; k < c[i]; k++) have[a++] = i + 1;
        for (int k = 0; k < e[i]; k++) want[b++] = i + 1;
    }
    long long running = 0, moves = 0;
    int ok = 1, count = 0, head = 0, tail = 0;
    for (int i = 0; i < total; i++) {
        running += want[i] - have[i];
        if (running < 0) ok = 0;
    }
    if (running) ok = 0;
    for (int i = 0; ok && i < total; i++) {
        int pos = have[i], goal = want[i];
        if (goal > pos) {
            at[tail] = pos;
            left[tail++] = goal - pos;
        }
        int need = pos - goal;
        while (need > 0) {
            int h = need < left[head] ? need : left[head];
            from_left[count] = at[head];
            from_right[count] = pos;
            steps[count++] = h;
            moves += h;
            pos -= h;
            need -= h;
            at[head] += h;
            left[head] -= h;
            if (left[head] == 0) head++;
        }
    }
    free(have);
    free(want);
    free(at);
    free(left);
    *lines = count;
    return ok ? moves : -1;
}

int main(void) {
    int cases;
    if (scanf("%d", &cases) != 1) return 0;
    int* p = (int*)malloc(200000 * sizeof(int));
    int* q = (int*)malloc(200000 * sizeof(int));
    int* h = (int*)malloc(200000 * sizeof(int));
    while (cases--) {
        int n, lines = 0;
        if (scanf("%d", &n) != 1) return 0;
        int* c = (int*)malloc(n * sizeof(int));
        int* e = (int*)malloc(n * sizeof(int));
        for (int i = 0; i < n; i++) scanf("%d", &c[i]);
        for (int i = 0; i < n; i++) scanf("%d", &e[i]);
        long long moves = carry_planks(n, c, e, p, q, h, &lines);
        if (moves < 0) {
            puts("-1");
        } else {
            printf("%lld %d\n", moves, lines);
            for (int i = 0; i < lines; i++) printf("%d %d %d\n", p[i], q[i], h[i]);
        }
        free(c);
        free(e);
    }
    free(p);
    free(q);
    free(h);
    return 0;
}
