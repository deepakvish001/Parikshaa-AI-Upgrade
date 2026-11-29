#include <stdio.h>
#include <stdlib.h>

/* A ring buffer is a deque by hand: head is the front, and the items are
   ring[head], ring[head + 1], ... (mod cap). Moving the front child to the back is
   "copy it to the slot after the last item, then advance head": O(1). */
int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int cap = n;
    int *ring = malloc(sizeof(int) * (size_t)cap);
    for (int i = 0; i < n; i++) ring[i] = i + 1;
    int head = 0, size = n;
    char *out = malloc((size_t)n * 8 + 2);
    size_t len = 0;
    while (size > 0) {
        for (int c = 1; c < k; c++) {
            ring[(head + size) % cap] = ring[head];
            head = (head + 1) % cap;
        }
        int child = ring[head];
        head = (head + 1) % cap;
        size--;
        len += (size_t)sprintf(out + len, size > 0 ? "%d " : "%d\n", child);
    }
    fwrite(out, 1, len, stdout);
    free(out);
    free(ring);
    return 0;
}
