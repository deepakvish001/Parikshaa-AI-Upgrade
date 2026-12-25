#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes charging stops, rides done and charge left into out[0..2]. */
void run_shift(int B, int R, const int* d, int n, int* out) {
    int charge = B, stops = 0, done = 0;
    for (int i = 0; i < n; i++) {
        int x = d[i];
        if (x > B - R) continue;
        if (charge - x < R) {
            stops++;
            charge = B;
        }
        charge -= x;
        done++;
    }
    out[0] = stops;
    out[1] = done;
    out[2] = charge;
}

int main(void) {
    int n, B, R;
    if (scanf("%d %d %d", &n, &B, &R) != 3) return 0;
    int* d = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &d[i]);
    int out[3];
    run_shift(B, R, d, n, out);
    printf("%d %d %d\n", out[0], out[1], out[2]);
    free(d);
    return 0;
}
