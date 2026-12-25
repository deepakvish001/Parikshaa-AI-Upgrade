#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the final order into songs[0..n-1]. */
void replay_songs(int n, const int* ks, int q, int* songs) {
    for (int i = 0; i < n; i++) songs[i] = i + 1;
    for (int j = 0; j < q; j++) {
        int k = ks[j];
        int chosen = songs[k - 1];
        for (int i = k - 1; i > 0; i--) songs[i] = songs[i - 1];
        songs[0] = chosen;
    }
}

int main(void) {
    int n, q;
    static int ks[1005], songs[105];
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < q; i++) scanf("%d", &ks[i]);
    replay_songs(n, ks, q, songs);
    for (int i = 0; i < n; i++) printf("%d%s", songs[i], i + 1 < n ? " " : "\n");
    return 0;
}
