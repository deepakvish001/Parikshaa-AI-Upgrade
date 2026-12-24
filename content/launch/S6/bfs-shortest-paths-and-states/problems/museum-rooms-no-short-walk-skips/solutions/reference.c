#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static void search(int n, int start, const int* head, const int* nxt, const int* to, int* d) {
    int* queue = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) d[i] = -1;
    d[start] = 0;
    queue[0] = start;
    int tail = 1;
    for (int h = 0; h < tail; h++) {
        int u = queue[h];
        for (int e = head[u]; e >= 0; e = nxt[e])
            if (d[to[e]] < 0) {
                d[to[e]] = d[u] + 1;
                queue[tail++] = to[e];
            }
    }
    free(queue);
}

/* Writes the unavoidable rooms into out in walking order and returns how many (0 if room n is cut off). */
int must_pass(int n, int m, const int* a, const int* b, int* out) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* nxt = (int*)malloc((2 * m + 1) * sizeof(int));
    int* to = (int*)malloc((2 * m + 1) * sizeof(int));
    int* one = (int*)malloc((n + 1) * sizeof(int));
    int* last = (int*)malloc((n + 1) * sizeof(int));
    int* cnt = (int*)calloc(n + 1, sizeof(int));
    int* room = (int*)calloc(n + 1, sizeof(int));
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int i = 0; i < m; i++) {
        to[2 * i] = b[i]; nxt[2 * i] = head[a[i]]; head[a[i]] = 2 * i;
        to[2 * i + 1] = a[i]; nxt[2 * i + 1] = head[b[i]]; head[b[i]] = 2 * i + 1;
    }
    search(n, 1, head, nxt, to, one);
    search(n, n, head, nxt, to, last);
    int total = one[n], size = 0;
    for (int u = 1; u <= n && total >= 0; u++)
        if (one[u] >= 0 && one[u] + last[u] == total) {
            cnt[one[u]]++;
            room[one[u]] = u;
        }
    for (int i = 0; i <= total; i++)
        if (cnt[i] == 1) out[size++] = room[i];
    free(head); free(nxt); free(to); free(one); free(last); free(cnt); free(room);
    return size;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* a = (int*)malloc((m + 1) * sizeof(int));
    int* b = (int*)malloc((m + 1) * sizeof(int));
    int* out = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    int size = must_pass(n, m, a, b, out);
    if (size == 0) {
        printf("-1\n");
    } else {
        printf("%d\n", size);
        for (int i = 0; i < size; i++) printf("%s%d", i ? " " : "", out[i]);
        printf("\n");
    }
    free(a); free(b); free(out);
    return 0;
}
