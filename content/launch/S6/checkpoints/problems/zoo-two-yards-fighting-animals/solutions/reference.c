#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* fights holds m rows of u, v. Returns the vet count and writes the sunny count. */
int split_yards(int n, int m, int (*fights)[2], int* sunny) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* nxt = (int*)malloc((2 * m + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int i = 0; i < 2 * m; i++) {
        int from = fights[i / 2][i % 2];
        nxt[i] = head[from];
        head[from] = i;
    }
    int* side = (int*)malloc((n + 1) * sizeof(int));
    int* group = (int*)malloc(n * sizeof(int));
    for (int i = 0; i <= n; i++) side[i] = -1;
    int vet = 0;
    *sunny = 0;
    for (int s = 1; s <= n; s++) {
        if (side[s] >= 0) continue;
        side[s] = 0;
        group[0] = s;
        int size = 1, ok = 1;
        int colours[2] = {1, 0};
        for (int i = 0; i < size; i++) {
            int x = group[i];
            for (int e = head[x]; e >= 0; e = nxt[e]) {
                int y = fights[e / 2][1 - e % 2];
                if (side[y] < 0) {
                    side[y] = 1 - side[x];
                    colours[side[y]]++;
                    group[size++] = y;
                } else if (side[y] == side[x]) {
                    ok = 0;
                }
            }
        }
        if (ok) *sunny += colours[0] > colours[1] ? colours[0] : colours[1];
        else vet += size;
    }
    free(head);
    free(nxt);
    free(side);
    free(group);
    return vet;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int (*fights)[2] = malloc((m + 1) * sizeof(*fights));
    for (int i = 0; i < m; i++) scanf("%d %d", &fights[i][0], &fights[i][1]);
    int sunny;
    int vet = split_yards(n, m, fights, &sunny);
    printf("%d %d\n", vet, sunny);
    return 0;
}
