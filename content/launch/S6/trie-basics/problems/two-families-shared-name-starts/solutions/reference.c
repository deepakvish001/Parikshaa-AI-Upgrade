#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int nxt[300005][26];
static int through_count[300005];

long long shared_letters(int n, char (*bride)[11], int m, char (*groom)[11]) {
    int used = 1;
    for (int i = 0; i < n; i++) {
        int node = 0;
        for (const char* p = bride[i]; *p; p++) {
            int c = *p - 'a';
            if (nxt[node][c] == 0) nxt[node][c] = used++;
            node = nxt[node][c];
            through_count[node]++;
        }
    }
    long long total = 0;
    for (int i = 0; i < m; i++) {
        int node = 0;
        for (const char* p = groom[i]; *p; p++) {
            node = nxt[node][*p - 'a'];
            if (node == 0) break;
            total += through_count[node];
        }
    }
    return total;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    char (*bride)[11] = malloc(n * sizeof *bride);
    char (*groom)[11] = malloc(m * sizeof *groom);
    for (int i = 0; i < n; i++) scanf("%10s", bride[i]);
    for (int i = 0; i < m; i++) scanf("%10s", groom[i]);
    printf("%lld\n", shared_letters(n, bride, m, groom));
    return 0;
}
