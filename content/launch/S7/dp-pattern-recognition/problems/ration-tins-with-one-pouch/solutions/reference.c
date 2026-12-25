#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int best_food(int cap, const int* w, const int* p, const int* c, const int* q, int n) {
    static int best[10001], fresh[10001], at[10001], key[10001];
    for (int i = 0; i < n; i++) {
        int step = w[i], value = p[i], stock = c[i], pouch = q[i];
        int room = cap - pouch;
        for (int x = 0; x <= cap; x++) fresh[x] = best[x];
        for (int r = 0; r < step && r <= room; r++) {
            int head = 0, tail = 0, j = 0;
            for (int y = r; y <= room; y += step, j++) {
                while (head < tail && at[head] < j - stock) head++;
                if (head < tail && key[head] + j * value > fresh[y + pouch]) fresh[y + pouch] = key[head] + j * value;
                int now = best[y] - j * value;
                while (tail > head && key[tail - 1] <= now) tail--;
                at[tail] = j;
                key[tail++] = now;
            }
        }
        for (int x = 0; x <= cap; x++) best[x] = fresh[x];
    }
    return best[cap];
}

int main(void) {
    int n, cap, w[100], p[100], c[100], q[100];
    if (scanf("%d %d", &n, &cap) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d %d %d %d", &w[i], &p[i], &c[i], &q[i]);
    printf("%d\n", best_food(cap, w, p, c, q, n));
    return 0;
}
