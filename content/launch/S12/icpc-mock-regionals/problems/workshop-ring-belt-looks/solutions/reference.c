#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long start_at = 0, direction = 1, size_n;

static int where(long long s) {
    return (int)(((start_at + direction * s) % size_n + size_n) % size_n);
}

/* commands holds triples kind, x, y. Writes the looks into seen (returns their count) and the final belt. */
int run_belt(int n, int* belt, int q, const int* commands, int* seen, int* final_belt) {
    int looks = 0;
    size_n = n;
    for (int t = 0; t < q; t++) {
        const int* c = commands + 3 * t;
        if (c[0] == 1) {
            start_at = where(-(long long)c[1]);
        } else if (c[0] == 2) {
            start_at = where(n - 1);
            direction = -direction;
        } else if (c[0] == 3) {
            int i = where(c[1] - 1), j = where(c[2] - 1);
            int v = belt[i];
            belt[i] = belt[j];
            belt[j] = v;
        } else {
            seen[looks++] = belt[where(c[1] - 1)];
        }
    }
    for (int s = 0; s < n; s++) final_belt[s] = belt[where(s)];
    return looks;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* belt = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &belt[i]);
    int* commands = (int*)calloc(3 * (size_t)q, sizeof(int));
    for (int t = 0; t < q; t++) {
        int* c = commands + 3 * t;
        scanf("%d", &c[0]);
        if (c[0] != 2) scanf("%d", &c[1]);
        if (c[0] == 3) scanf("%d", &c[2]);
    }
    int* seen = (int*)malloc(q * sizeof(int));
    int* result = (int*)malloc(n * sizeof(int));
    int looks = run_belt(n, belt, q, commands, seen, result);
    for (int i = 0; i < looks; i++) printf("%d\n", seen[i]);
    for (int i = 0; i < n; i++) printf("%d%c", result[i], i + 1 < n ? ' ' : '\n');
    return 0;
}
