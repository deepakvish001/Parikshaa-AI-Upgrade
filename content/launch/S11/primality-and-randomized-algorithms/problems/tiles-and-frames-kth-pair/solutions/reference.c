#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <time.h>

int* tileSize;
int* frameSize;
long long asked = 0, allowed = 0;

int ask(int i, int j) {
    if (++asked > allowed) {
        puts("Too many questions");
        exit(0);
    }
    return (tileSize[i] > frameSize[j]) - (tileSize[i] < frameSize[j]);
}

/* Writes the tile and the frame of the k-th smallest size. */
void kth_pair(int n, int k, int* outTile, int* outFrame) {
    unsigned long long state = (unsigned long long)time(NULL) ^ (unsigned long long)clock() ^ 0x9e3779b97f4a7c15ULL;
    int* tiles = (int*)malloc(n * sizeof(int));
    int* frames = (int*)malloc(n * sizeof(int));
    int* side[4];
    for (int i = 0; i < 4; i++) side[i] = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) tiles[i] = frames[i] = i + 1;
    int have = n;
    while (1) {
        state ^= state << 13;
        state ^= state >> 7;
        state ^= state << 17;
        int frame = frames[state % have];
        int s = 0, b = 0, l = 0, h = 0, partner = 0;
        for (int x = 0; x < have; x++) {
            int way = ask(tiles[x], frame);
            if (way < 0) side[0][s++] = tiles[x];
            else if (way > 0) side[1][b++] = tiles[x];
            else partner = tiles[x];
        }
        for (int x = 0; x < have; x++) {
            if (frames[x] == frame) continue;
            if (ask(partner, frames[x]) > 0) side[2][l++] = frames[x];
            else side[3][h++] = frames[x];
        }
        if (k == s + 1) {
            *outTile = partner;
            *outFrame = frame;
            break;
        }
        if (k <= s) {
            memcpy(tiles, side[0], s * sizeof(int));
            memcpy(frames, side[2], l * sizeof(int));
            have = s;
        } else {
            memcpy(tiles, side[1], b * sizeof(int));
            memcpy(frames, side[3], h * sizeof(int));
            have = b;
            k -= s + 1;
        }
    }
    for (int i = 0; i < 4; i++) free(side[i]);
    free(tiles);
    free(frames);
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    tileSize = (int*)malloc((n + 1) * sizeof(int));
    frameSize = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &tileSize[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &frameSize[i]);
    allowed = 30LL * n + 100;
    int tile, frame;
    kth_pair(n, k, &tile, &frame);
    printf("%d %d\n", tile, frame);
    return 0;
}
