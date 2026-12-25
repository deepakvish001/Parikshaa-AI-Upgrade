#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* kind[i]: 0 ADD, 1 NEXT, 2 FLIP, 3 PLAY. Writes the reports into out and returns how many. */
int jukebox(int q, const int* kind, const int* x, int* out) {
    static int songs[200005];
    int head = 100002, tail = 100002, flipped = 0, m = 0;
    for (int i = 0; i < q; i++) {
        if (kind[i] == 2) {
            flipped = !flipped;
        } else if (kind[i] == 3) {
            if (head == tail) out[m++] = -1;
            else if (flipped) out[m++] = songs[--tail];
            else out[m++] = songs[head++];
        } else if ((kind[i] == 0) != flipped) {
            songs[tail++] = x[i];
        } else {
            songs[--head] = x[i];
        }
    }
    out[m++] = tail - head;
    return m;
}

int main(void) {
    static int kind[100000], x[100000], out[100001];
    int q;
    if (scanf("%d", &q) != 1) return 0;
    for (int i = 0; i < q; i++) {
        char word[8];
        scanf("%7s", word);
        kind[i] = word[0] == 'A' ? 0 : word[0] == 'N' ? 1 : word[0] == 'F' ? 2 : 3;
        if (kind[i] < 2) scanf("%d", &x[i]);
    }
    int m = jukebox(q, kind, x, out);
    for (int i = 0; i < m; i++) printf("%d\n", out[i]);
    return 0;
}
