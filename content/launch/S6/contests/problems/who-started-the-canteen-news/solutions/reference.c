#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* friendship i joins a[i] and b[i]; who[j] first heard at minute[j].
   Writes the starters into out, in order, and returns how many there are. */
int possible_starters(int n, int m, int k, const int* a, const int* b, const int* who, const int* minute, int* out) {
    int* first = (int*)calloc(n + 1, sizeof(int));
    int* next = (int*)malloc((2 * m + 1) * sizeof(int));
    int* to = (int*)malloc((2 * m + 1) * sizeof(int));
    int used = 0;
    for (int i = 0; i < m; i++) {
        to[++used] = b[i];
        next[used] = first[a[i]];
        first[a[i]] = used;
        to[++used] = a[i];
        next[used] = first[b[i]];
        first[b[i]] = used;
    }
    int* fits = (int*)calloc(n + 1, sizeof(int));
    int* heard = (int*)malloc((n + 1) * sizeof(int));
    int* line = (int*)malloc(n * sizeof(int));
    for (int j = 0; j < k; j++) {
        for (int x = 0; x <= n; x++) heard[x] = -1;
        heard[who[j]] = 0;
        line[0] = who[j];
        int tail = 1;
        for (int head = 0; head < tail; head++) {
            int x = line[head];
            for (int e = first[x]; e; e = next[e]) {
                int y = to[e];
                if (heard[y] < 0) {
                    heard[y] = heard[x] + 1;
                    line[tail++] = y;
                }
            }
        }
        for (int h = 0; h < tail; h++)
            if (heard[line[h]] == minute[j]) fits[line[h]]++;
    }
    int found = 0;
    for (int x = 1; x <= n; x++)
        if (fits[x] == k) out[found++] = x;
    return found;
}

int main(void) {
    static int a[100005], b[100005], who[10], minute[10], out[100005];
    int n, m, k;
    if (scanf("%d %d %d", &n, &m, &k) != 3) return 0;
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    for (int j = 0; j < k; j++) scanf("%d %d", &who[j], &minute[j]);
    int found = possible_starters(n, m, k, a, b, who, minute, out);
    printf("%d\n", found);
    for (int i = 0; i < found; i++) printf("%d%c", out[i], i + 1 < found ? ' ' : '\n');
    return 0;
}
