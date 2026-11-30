#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* C has no deque. A ring buffer of 1024 slots is enough, because the roster never holds more
   than 1000 badges: head is the front, size the number of badges. k reaches 10^18: long long. A turn makes
   k % size moves, or size - (k % size) moves from the back to the front when that is shorter. */
#define CAP 1024
int ring[CAP];

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int head = 0, size = 0;
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &ring[i]) != 1) return 0;
        size++;
    }
    char *out = malloc((size_t)q * 12 + 2);
    size_t len = 0;
    char op[4];
    for (int t = 0; t < q; t++) {
        if (scanf("%3s", op) != 1) return 0;
        if (op[0] == 'R') {
            long long k;
            if (scanf("%lld", &k) != 1) return 0;
            if (size > 0) {
                long long m = k % size;
                if (m <= size - m) {
                    for (long long j = 0; j < m; j++) {      /* front to back */
                        ring[(head + size) % CAP] = ring[head];
                        head = (head + 1) % CAP;
                    }
                } else {
                    for (long long j = 0; j < size - m; j++) { /* back to front: shorter */
                        int last = (head + size - 1) % CAP;
                        head = (head + CAP - 1) % CAP;
                        ring[head] = ring[last];
                    }
                }
            }
        } else if (op[0] == 'A') {
            int x;
            if (scanf("%d", &x) != 1) return 0;
            ring[(head + size) % CAP] = x;
            size++;
        } else if (op[0] == 'F') {
            if (size == 0) len += (size_t)sprintf(out + len, "EMPTY\n");
            else len += (size_t)sprintf(out + len, "%d\n", ring[head]);
        } else {
            if (size == 0) {
                len += (size_t)sprintf(out + len, "EMPTY\n");
            } else {
                len += (size_t)sprintf(out + len, "%d\n", ring[head]);
                head = (head + 1) % CAP;
                size--;
            }
        }
    }
    fwrite(out, 1, len, stdout);
    free(out);
    return 0;
}
