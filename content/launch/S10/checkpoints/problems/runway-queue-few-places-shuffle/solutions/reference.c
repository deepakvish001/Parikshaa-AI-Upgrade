#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* sep has c * c values row by row; ready and kind are in queue order, kind values are 1..c. */
int last_takeoff(int n, int c, int a, int b, const int* sep, const int* ready, const int* kind) {
    const int NONE = 2147483647;
    int states[2560], nxt[2560];
    int size = (1 << (a + b)) * 2 * (c + 1);
    for (int s = 0; s < size; s++) states[s] = NONE;
    states[((1 << b) - 1) * (c + 1) + c] = 0;
    for (int turn = 0; turn < n; turn++) {
        int low = turn - b;
        for (int s = 0; s < size; s++) nxt[s] = NONE;
        for (int s = 0; s < size; s++) {
            if (states[s] == NONE) continue;
            int mask = s / (c + 1), last = s % (c + 1);
            int end = (low >= 0 && !(mask & 1)) ? 0 : a + b;
            for (int t = 0; t <= end; t++) {
                int i = low + t;
                if ((mask >> t & 1) || i >= n) continue;
                int y = kind[i] - 1;
                int at = ready[i];
                if (last < c && states[s] + sep[last * c + y] > at) at = states[s] + sep[last * c + y];
                int key = ((mask | 1 << t) >> 1) * (c + 1) + y;
                if (at < nxt[key]) nxt[key] = at;
            }
        }
        memcpy(states, nxt, size * sizeof(int));
    }
    int best = NONE;
    for (int s = 0; s < size; s++)
        if (states[s] < best) best = states[s];
    return best;
}

int main(void) {
    int n, c, a, b;
    if (scanf("%d %d %d %d", &n, &c, &a, &b) != 4) return 0;
    int sep[16];
    for (int k = 0; k < c * c; k++) scanf("%d", &sep[k]);
    int* ready = (int*)malloc(n * sizeof(int));
    int* kind = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &ready[i], &kind[i]);
    printf("%d\n", last_takeoff(n, c, a, b, sep, ready, kind));
    return 0;
}
