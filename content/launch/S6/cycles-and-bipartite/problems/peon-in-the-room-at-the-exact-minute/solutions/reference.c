#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes one letter per bell into out and ends it with a zero. */
void can_be_there(int n, int m, const int* a, const int* b, int q, const int* room, const int* minute, char* out) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* next = (int*)malloc((2 * m + 1) * sizeof(int));
    int* to = (int*)malloc((2 * m + 1) * sizeof(int));
    int* best = (int*)malloc((2 * n + 2) * sizeof(int));
    int* order = (int*)malloc((2 * n + 2) * sizeof(int));
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int i = 0; i < 2 * n + 2; i++) best[i] = -1;
    int e = 0;
    for (int i = 0; i < m; i++) {
        to[e] = b[i];
        next[e] = head[a[i]];
        head[a[i]] = e++;
        to[e] = a[i];
        next[e] = head[b[i]];
        head[b[i]] = e++;
    }
    best[2] = 0;
    order[0] = 2;
    int size = 1;
    for (int i = 0; i < size; i++) {
        int state = order[i];
        int u = state / 2, p = state % 2;
        for (int k = head[u]; k >= 0; k = next[k]) {
            int nxt = 2 * to[k] + 1 - p;
            if (best[nxt] < 0) {
                best[nxt] = best[state] + 1;
                order[size++] = nxt;
            }
        }
    }
    for (int j = 0; j < q; j++) {
        int first = best[2 * room[j] + minute[j] % 2];
        int ok = first >= 0 && first <= minute[j] && (minute[j] == 0 || head[1] >= 0);
        out[j] = ok ? 'Y' : 'N';
    }
    out[q] = 0;
    free(head); free(next); free(to); free(best); free(order);
}

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    int* a = (int*)malloc((m + 1) * sizeof(int));
    int* b = (int*)malloc((m + 1) * sizeof(int));
    int* room = (int*)malloc((q + 1) * sizeof(int));
    int* minute = (int*)malloc((q + 1) * sizeof(int));
    char* out = (char*)malloc(q + 2);
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    for (int j = 0; j < q; j++) scanf("%d %d", &room[j], &minute[j]);
    can_be_there(n, m, a, b, q, room, minute, out);
    puts(out);
    free(a); free(b); free(room); free(minute); free(out);
    return 0;
}
