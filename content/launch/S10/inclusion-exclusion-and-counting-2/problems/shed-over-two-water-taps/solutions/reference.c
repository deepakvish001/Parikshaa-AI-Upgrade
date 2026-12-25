#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long count_spots(int W, int H, int a, int b, int k, int taps[][2]) {
    static int boxes[1 << 16][4];
    boxes[0][0] = 1;
    boxes[0][1] = W - a + 1;
    boxes[0][2] = 1;
    boxes[0][3] = H - b + 1;
    long long total = 0;
    for (int mask = 1; mask < (1 << k); mask++) {
        int i = __builtin_ctz(mask);
        int x = taps[i][0], y = taps[i][1];
        int* from = boxes[mask & (mask - 1)];
        int* box = boxes[mask];
        box[0] = from[0] > x - a + 1 ? from[0] : x - a + 1;
        box[1] = from[1] < x ? from[1] : x;
        box[2] = from[2] > y - b + 1 ? from[2] : y - b + 1;
        box[3] = from[3] < y ? from[3] : y;
        long long wide = box[1] - box[0] + 1, tall = box[3] - box[2] + 1;
        long long area = wide > 0 && tall > 0 ? wide * tall : 0;
        int size = __builtin_popcount(mask);
        long long weight = size % 2 == 0 ? size - 1 : 1 - size;
        total += weight * area;
    }
    return total;
}

int main(void) {
    int W, H, a, b, k;
    int taps[16][2];
    if (scanf("%d %d %d %d %d", &W, &H, &a, &b, &k) != 5) return 0;
    for (int i = 0; i < k; i++) scanf("%d %d", &taps[i][0], &taps[i][1]);
    printf("%lld\n", count_spots(W, H, a, b, k, taps));
    return 0;
}
