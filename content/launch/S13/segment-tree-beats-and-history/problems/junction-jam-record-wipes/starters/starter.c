#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* events[i] is {1, l, r, v}, {2, l, r, 0} or {3, l, r, 0}. Writes the answers to out, returns how many. */
int jam_records(int n, const int* score, int q, int (*events)[4], long long* out) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int n, k, q;
    if (scanf("%d %d %d", &n, &k, &q) != 3) return 0;
    int* score = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < k; i++) scanf("%d", &score[i]);
    for (int i = k; i < n; i++) score[i] = score[i - k];
    int (*events)[4] = calloc(q, sizeof(*events));
    for (int i = 0; i < q; i++) {
        scanf("%d %d %d", &events[i][0], &events[i][1], &events[i][2]);
        if (events[i][0] == 1) scanf("%d", &events[i][3]);
    }
    long long* out = (long long*)malloc(q * sizeof(long long));
    int asked = jam_records(n, score, q, events, out);
    for (int i = 0; i < asked; i++) printf("%lld\n", out[i]);
    free(score);
    free(events);
    free(out);
    return 0;
}
