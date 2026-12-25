#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Write the finished ring into answer and return 1, or return 0 if no painting has turn score d. */
int paint_ring(int n, int d, const char* ring, char* answer) {
    const char* order = "RYG";
    int* colour = (int*)malloc(n * sizeof(int));
    int* at = (int*)malloc(n * sizeof(int));
    int m = 0;
    for (int i = 0; i < n; i++) {
        colour[i] = ring[i] == 'R' ? 0 : ring[i] == 'Y' ? 1 : ring[i] == 'G' ? 2 : -1;
        if (colour[i] >= 0) at[m++] = i;
    }
    if (m == 0) {
        colour[0] = 0;
        at[m++] = 0;
    }
    int* length = (int*)malloc(m * sizeof(int));
    int* low = (int*)malloc(m * sizeof(int));
    int* high = (int*)malloc(m * sizeof(int));
    long long total = 0;
    for (int k = 0; k < m; k++) {
        int start = at[k], end = at[(k + 1) % m];
        length[k] = (end - start - 1 + n) % n + 1;
        int rest = (colour[end] - colour[start] + 3) % 3;
        if (rest % 2 != length[k] % 2) rest += 3;
        low[k] = -length[k] + (rest + length[k]) % 6;
        if (low[k] > length[k]) return 0;
        high[k] = length[k] - ((length[k] - rest) % 6 + 6) % 6;
        total += low[k];
    }
    long long extra = d - total;
    if (extra < 0 || extra % 6 != 0) return 0;
    for (int k = 0; k < m; k++) {
        int add = extra < high[k] - low[k] ? (int)extra : high[k] - low[k];
        extra -= add;
        int ups = (length[k] + low[k] + add) / 2;
        int now = colour[at[k]];
        for (int step = 1; step < length[k]; step++) {
            now = (now + (step <= ups ? 1 : 2)) % 3;
            colour[(at[k] + step) % n] = now;
        }
    }
    if (extra) return 0;
    for (int i = 0; i < n; i++) answer[i] = order[colour[i]];
    answer[n] = '\0';
    free(colour);
    free(at);
    free(length);
    free(low);
    free(high);
    return 1;
}

int main(void) {
    static char ring[100005], answer[100005];
    int n, d;
    if (scanf("%d %d %100000s", &n, &d, ring) != 3) return 0;
    if (paint_ring(n, d, ring, answer))
        puts(answer);
    else
        puts("-1");
    return 0;
}
