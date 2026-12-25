#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* kinds[i - 1] is the kind of job i; rules holds m rows of a, b. Returns the shifts or -1. */
int fewest_shifts(int n, const char* kinds, int m, int (*rules)[2]) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* nxt = (int*)malloc((m + 1) * sizeof(int));
    int* waiting = (int*)calloc(n + 1, sizeof(int));
    int* shift = (int*)calloc(n + 1, sizeof(int));
    int* queue = (int*)malloc(n * sizeof(int));
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int i = 0; i < m; i++) {
        nxt[i] = head[rules[i][0]];
        head[rules[i][0]] = i;
        waiting[rules[i][1]]++;
    }
    int size = 0, best = 0;
    for (int x = 1; x <= n; x++) {
        shift[x] = kinds[x - 1] == 'D' ? 1 : 2;
        if (waiting[x] == 0) queue[size++] = x;
    }
    for (int i = 0; i < size; i++) {
        int x = queue[i];
        for (int e = head[x]; e >= 0; e = nxt[e]) {
            int y = rules[e][1];
            int need = shift[x] + (kinds[x - 1] != kinds[y - 1]);
            if (need > shift[y]) shift[y] = need;
            if (--waiting[y] == 0) queue[size++] = y;
        }
    }
    for (int x = 1; x <= n; x++)
        if (shift[x] > best) best = shift[x];
    free(head);
    free(nxt);
    free(waiting);
    free(shift);
    free(queue);
    return size < n ? -1 : best;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    char* kinds = (char*)malloc(n + 1);
    scanf("%s", kinds);
    int (*rules)[2] = malloc((m + 1) * sizeof(*rules));
    for (int i = 0; i < m; i++) scanf("%d %d", &rules[i][0], &rules[i][1]);
    printf("%d\n", fewest_shifts(n, kinds, m, rules));
    return 0;
}
