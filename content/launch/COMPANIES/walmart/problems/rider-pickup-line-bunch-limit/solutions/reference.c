#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* An event 0 serves; g > 0 is a rider of app g. Writes the answers to out and returns their count. */
int serve_order(int c, const int* events, int q, int* out) {
    static int head[100005], tail[100005], size[100005], after[100005], newest[100005];
    int bunches = 0, front = 1, rider = 0, served = 0;
    for (int i = 0; i < q; i++) {
        int g = events[i];
        if (g == 0) {
            if (front > bunches) {
                out[served++] = -1;
                continue;
            }
            out[served++] = head[front];
            head[front] = after[head[front]];
            if (--size[front] == 0) front++;
            continue;
        }
        rider++;
        int b = newest[g];
        if (b > 0 && size[b] > 0 && size[b] < c) {
            after[tail[b]] = rider;
            tail[b] = rider;
            size[b]++;
        } else {
            b = ++bunches;
            head[b] = tail[b] = rider;
            size[b] = 1;
            newest[g] = b;
        }
    }
    return served;
}
int main(void) {
    int q, c;
    if (scanf("%d %d", &q, &c) != 2) return 0;
    int* events = (int*)malloc(q * sizeof(int));
    int* out = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < q; i++) scanf("%d", &events[i]);
    int served = serve_order(c, events, q, out);
    for (int i = 0; i < served; i++) printf("%s%d", i ? " " : "", out[i]);
    printf("\n");
    free(events);
    free(out);
    return 0;
}
