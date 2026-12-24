#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int seat_guests(int n, const int* family, const int* want, int m) {
    const int INF = 1000000000;
    static int rows[2][2001];
    int* prev = rows[0];
    int* cur = rows[1];
    for (int c = 0; c <= n; c++) prev[c] = INF;
    for (int j = 0; j < m; j++) {
        for (int c = 0; c <= n; c++) cur[c] = INF;
        int same = j > 0 && family[j] == family[j - 1];
        int low = j == 0 ? 0 : INF;
        for (int c = 1; c <= n; c++) {
            if (j > 0 && c >= 2 && prev[c - 2] < low) low = prev[c - 2];
            int base = same ? prev[c - 1] : low;
            if (base < INF) cur[c] = base + abs(c - want[j]);
        }
        int* swap = prev;
        prev = cur;
        cur = swap;
    }
    int best = INF;
    for (int c = 0; c <= n; c++) if (prev[c] < best) best = prev[c];
    return best < INF ? best : -1;
}

int main(void) {
    static int family[2000], want[2000];
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < m; i++) scanf("%d", &family[i]);
    for (int i = 0; i < m; i++) scanf("%d", &want[i]);
    printf("%d\n", seat_guests(n, family, want, m));
    return 0;
}
