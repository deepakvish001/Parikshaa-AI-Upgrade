#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* parent[i] is the parent of office i, for i = 2..n. Write answers[k] = 1 (yes) or 0 (no) for (u[k], v[k]). */
void office_inside(int n, const int* parent, int q, const int* u, const int* v, char* answers) {
    int* head = (int*)calloc(n + 1, sizeof(int));
    int* next = (int*)calloc(n + 1, sizeof(int));
    int* enter = (int*)calloc(n + 1, sizeof(int));
    int* leave = (int*)calloc(n + 1, sizeof(int));
    int* stack = (int*)calloc(2 * n + 1, sizeof(int));
    for (int i = 2; i <= n; i++) {
        next[i] = head[parent[i]];
        head[parent[i]] = i;
    }
    int top = 0, clock_now = 0;
    stack[top++] = 1;
    while (top > 0) {
        int x = stack[--top];
        if (x > 0) {
            enter[x] = ++clock_now;
            stack[top++] = -x;
            for (int c = head[x]; c != 0; c = next[c]) stack[top++] = c;
        } else {
            leave[-x] = clock_now;
        }
    }
    for (int k = 0; k < q; k++) answers[k] = enter[u[k]] <= enter[v[k]] && enter[v[k]] <= leave[u[k]];
    free(head);
    free(next);
    free(enter);
    free(leave);
    free(stack);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* parent = (int*)calloc(n + 1, sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    int* u = (int*)calloc(q, sizeof(int));
    int* v = (int*)calloc(q, sizeof(int));
    for (int k = 0; k < q; k++) scanf("%d %d", &u[k], &v[k]);
    char* answers = (char*)calloc(q, 1);
    office_inside(n, parent, q, u, v, answers);
    for (int k = 0; k < q; k++) puts(answers[k] ? "YES" : "NO");
    free(parent);
    free(u);
    free(v);
    free(answers);
    return 0;
}
