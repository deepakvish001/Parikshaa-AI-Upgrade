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
    /* TODO: your code here */
    *outTile = 0;
    *outFrame = 0;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    tileSize = (int*)malloc((n + 1) * sizeof(int));
    frameSize = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &tileSize[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &frameSize[i]);
    allowed = 30LL * n + 100;
    /* call kth_pair and print */
    return 0;
}
