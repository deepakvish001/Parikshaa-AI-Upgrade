#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* events[i] is {1, t, l, r, x}, {2, t, l, r, v} or {3, t, l, r, 0}. Writes the answers to out, returns how many. */
int car_totals(int n, const int* flow, int q, int (*events)[5], long long* out) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int k, g, q;
    if (scanf("%d %d %d", &k, &g, &q) != 3) return 0;
    int n = k * g;
    int* flow = (int*)malloc(n * sizeof(int));
    for (int j = 0; j < k; j++) {
        scanf("%d", &flow[j * g]);
        for (int i = j * g + 1; i < (j + 1) * g; i++) flow[i] = flow[j * g];
    }
    int (*events)[5] = calloc(q, sizeof(*events));
    for (int i = 0; i < q; i++) {
        scanf("%d %d %d %d", &events[i][0], &events[i][1], &events[i][2], &events[i][3]);
        if (events[i][0] != 3) scanf("%d", &events[i][4]);
    }
    long long* out = (long long*)malloc(q * sizeof(long long));
    int asked = car_totals(n, flow, q, events, out);
    for (int i = 0; i < asked; i++) printf("%lld\n", out[i]);
    free(flow);
    free(events);
    free(out);
    return 0;
}
