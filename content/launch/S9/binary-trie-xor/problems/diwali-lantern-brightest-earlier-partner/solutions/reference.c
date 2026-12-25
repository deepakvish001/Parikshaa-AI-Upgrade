#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Write the glow and the number of partners of each lantern into glows and ways. */
void brightest_partners(int n, const int* code, int* glows, int* ways) {
    int (*child)[2] = calloc(30 * n + 2, sizeof(*child));
    int* through = (int*)calloc(30 * n + 2, sizeof(int));
    int nodes = 1;
    for (int i = 0; i < n; i++) {
        int value = code[i];
        if (i == 0) {
            glows[i] = -1;
            ways[i] = 0;
        } else {
            int node = 1, glow = 0;
            for (int b = 29; b >= 0; b--) {
                int want = ((value >> b) & 1) ^ 1;
                if (child[node][want]) glow |= 1 << b;
                else want ^= 1;
                node = child[node][want];
            }
            glows[i] = glow;
            ways[i] = through[node];
        }
        int node = 1;
        for (int b = 29; b >= 0; b--) {
            int bit = (value >> b) & 1;
            if (!child[node][bit]) child[node][bit] = ++nodes;
            node = child[node][bit];
            through[node]++;
        }
    }
    free(child);
    free(through);
}

int main(void) {
    static int code[50005], glows[50005], ways[50005];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &code[i]);
    brightest_partners(n, code, glows, ways);
    for (int i = 0; i < n; i++) printf("%d %d\n", glows[i], ways[i]);
    return 0;
}
