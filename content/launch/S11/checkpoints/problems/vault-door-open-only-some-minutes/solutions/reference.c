#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int common_divisor(int a, int b) {
    while (b) {
        int c = a % b;
        a = b;
        b = c;
    }
    return a < 0 ? -a : a;
}
/* passages: m pairs u v, flat. questions: q triples t p r, flat. Writes '0'/'1' and a final 0 into answer. */
void can_arrive(int n, int m, int q, const int* passages, const int* questions, char* answer) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* next = (int*)malloc(m * sizeof(int));
    int* to = (int*)malloc(m * sizeof(int));
    int* depth = (int*)malloc((n + 1) * sizeof(int));
    int* order = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) {
        head[i] = -1;
        depth[i] = -1;
    }
    for (int i = 0; i < m; i++) {
        int u = passages[2 * i];
        to[i] = passages[2 * i + 1];
        next[i] = head[u];
        head[u] = i;
    }
    depth[1] = 0;
    order[0] = 1;
    int size = 1, g = 0;
    for (int at = 0; at < size; at++) {
        int u = order[at];
        for (int e = head[u]; e >= 0; e = next[e]) {
            int v = to[e];
            if (depth[v] < 0) {
                depth[v] = depth[u] + 1;
                order[size++] = v;
            } else {
                g = common_divisor(g, depth[u] + 1 - depth[v]);
            }
        }
    }
    for (int i = 0; i < q; i++) {
        int t = questions[3 * i], p = questions[3 * i + 1], r = questions[3 * i + 2];
        answer[i] = (r - depth[t]) % common_divisor(g, p) == 0 ? '1' : '0';
    }
    answer[q] = 0;
    free(head);
    free(next);
    free(to);
    free(depth);
    free(order);
}

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    int* passages = (int*)malloc(2 * m * sizeof(int));
    int* questions = (int*)malloc(3 * q * sizeof(int));
    char* answer = (char*)malloc(q + 1);
    for (int i = 0; i < 2 * m; i++) scanf("%d", &passages[i]);
    for (int i = 0; i < 3 * q; i++) scanf("%d", &questions[i]);
    can_arrive(n, m, q, passages, questions, answer);
    printf("%s\n", answer);
    free(passages);
    free(questions);
    free(answer);
    return 0;
}
