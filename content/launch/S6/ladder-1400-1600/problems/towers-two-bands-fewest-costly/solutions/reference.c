#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* edge i joins towers eu[i] and ev[i]. */
int costly_towers(int n, int m, const int* eu, const int* ev) {
    int* head = (int*)calloc(n + 1, sizeof(int));
    int* next = (int*)malloc(sizeof(int) * (2 * m + 1));
    int* to = (int*)malloc(sizeof(int) * (2 * m + 1));
    int* band = (int*)malloc(sizeof(int) * (n + 1));
    int* group = (int*)malloc(sizeof(int) * (n + 1));
    int used = 0, total = 0;
    for (int i = 0; i < m; i++) {
        to[++used] = ev[i];
        next[used] = head[eu[i]];
        head[eu[i]] = used;
        to[++used] = eu[i];
        next[used] = head[ev[i]];
        head[ev[i]] = used;
    }
    for (int i = 0; i <= n; i++) band[i] = -1;
    for (int s = 1; s <= n && total >= 0; s++) {
        if (band[s] >= 0) continue;
        band[s] = 0;
        int size = 1, count[2] = {1, 0}, clash = 0;
        group[0] = s;
        for (int i = 0; i < size && !clash; i++) {
            int a = group[i];
            for (int k = head[a]; k > 0; k = next[k]) {
                int b = to[k];
                if (band[b] < 0) {
                    band[b] = 1 - band[a];
                    count[band[b]]++;
                    group[size++] = b;
                } else if (band[b] == band[a]) {
                    clash = 1;
                }
            }
        }
        if (clash) total = -1;
        else total += count[0] < count[1] ? count[0] : count[1];
    }
    free(head);
    free(next);
    free(to);
    free(band);
    free(group);
    return total;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* eu = (int*)malloc(sizeof(int) * (m + 1));
    int* ev = (int*)malloc(sizeof(int) * (m + 1));
    for (int i = 0; i < m; i++) scanf("%d %d", &eu[i], &ev[i]);
    printf("%d\n", costly_towers(n, m, eu, ev));
    free(eu);
    free(ev);
    return 0;
}
