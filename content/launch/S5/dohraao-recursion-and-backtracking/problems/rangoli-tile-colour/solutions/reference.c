#include <stdio.h>

char tile_colour(int k, long long r, long long c) {
    /* Base case: the level-0 pattern is one dark tile. */
    if (k == 0) return 'D';
    /* Four copies of level k - 1, each half wide. 1LL: the shift is done in 64 bits. */
    long long half = 1LL << (k - 1);
    int flip = r > half && c > half;
    /* Move (r, c) into its copy. */
    long long nr = r > half ? r - half : r;
    long long nc = c > half ? c - half : c;
    /* Leap of faith: the smaller pattern gives the colour inside the copy. */
    char inner = tile_colour(k - 1, nr, nc);
    if (flip) return inner == 'D' ? 'L' : 'D';
    return inner;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int k;
        long long r, c;
        scanf("%d %lld %lld", &k, &r, &c);
        printf("%c\n", tile_colour(k, r, c));
    }
    return 0;
}
