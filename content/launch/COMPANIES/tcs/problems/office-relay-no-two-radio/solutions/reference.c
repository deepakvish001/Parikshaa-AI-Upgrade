#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* links holds m triples u, v, t one after another. Returns the fewest hops from 1 to n, or -1. */
int fewest_hops(int n, const int* links, int m) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* next = (int*)malloc((2 * m + 1) * sizeof(int));
    int* to = (int*)malloc((2 * m + 1) * sizeof(int));
    int* kind = (int*)malloc((2 * m + 1) * sizeof(int));
    int* dist = (int*)malloc((2 * n + 2) * sizeof(int));
    int* order = (int*)malloc((2 * n + 2) * sizeof(int));
    for (int i = 0; i <= n; i++) head[i] = -1;
    int used = 0;
    for (int i = 0; i < m; i++) {
        for (int side = 0; side < 2; side++) {
            int a = links[3 * i + side], b = links[3 * i + 1 - side];
            to[used] = b;
            kind[used] = links[3 * i + 2];
            next[used] = head[a];
            head[a] = used++;
        }
    }
    for (int i = 0; i < 2 * n + 2; i++) dist[i] = -1;
    dist[2] = 0;
    order[0] = 2;
    int size = 1, answer = -1;
    for (int at = 0; at < size; at++) {
        int state = order[at];
        int here = state / 2, last = state % 2;
        if (here == n) {
            answer = dist[state];
            break;
        }
        for (int e = head[here]; e >= 0; e = next[e]) {
            int nxt = 2 * to[e] + kind[e];
            if (!(last && kind[e]) && dist[nxt] < 0) {
                dist[nxt] = dist[state] + 1;
                order[size++] = nxt;
            }
        }
    }
    free(head);
    free(next);
    free(to);
    free(kind);
    free(dist);
    free(order);
    return answer;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* links = (int*)malloc((3 * m + 1) * sizeof(int));
    for (int i = 0; i < 3 * m; i++) scanf("%d", &links[i]);
    printf("%d\n", fewest_hops(n, links, m));
    free(links);
    return 0;
}
