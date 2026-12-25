#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* road i goes eu[i] -> ev[i]. Returns -1 for no loop, else the count; good gets the road numbers. */
int roads_to_close(int n, int m, const int* eu, const int* ev, int* good) {
    int* head = (int*)calloc(n + 1, sizeof(int));
    int* next = (int*)malloc(sizeof(int) * (m + 1));
    int* count = (int*)calloc(n + 1, sizeof(int));
    int* state = (int*)calloc(n + 1, sizeof(int));
    int* came = (int*)calloc(n + 1, sizeof(int));
    int* at = (int*)malloc(sizeof(int) * (n + 1));
    int* stack = (int*)malloc(sizeof(int) * (n + 1));
    int* loop = (int*)malloc(sizeof(int) * (n + 1));
    int* into = (int*)malloc(sizeof(int) * (n + 1));
    int* order = (int*)malloc(sizeof(int) * (n + 1));
    char* chosen = (char*)calloc(m + 1, 1);
    for (int e = 1; e <= m; e++) {
        next[e] = head[eu[e - 1]];
        head[eu[e - 1]] = e;
        count[ev[e - 1]]++;
    }
    for (int i = 0; i <= n; i++) at[i] = head[i];
    int length = 0;
    for (int s = 1; s <= n && length == 0; s++) {
        if (state[s]) continue;
        state[s] = 1;
        int top = 0;
        stack[top++] = s;
        while (top > 0 && length == 0) {
            int a = stack[top - 1], e = at[a];
            if (e == 0) {
                state[a] = 2;
                top--;
                continue;
            }
            at[a] = next[e];
            int b = ev[e - 1];
            if (state[b] == 0) {
                state[b] = 1;
                came[b] = e;
                stack[top++] = b;
            } else if (state[b] == 1) {
                loop[length++] = e;
                while (a != b) {
                    loop[length++] = came[a];
                    a = eu[came[a] - 1];
                }
            }
        }
    }
    int found = -1;
    if (length > 0) {
        for (int j = 0; j < length; j++) {
            int closed = loop[j], size = 0;
            for (int t = 0; t <= n; t++) into[t] = count[t];
            into[ev[closed - 1]]--;
            for (int t = 1; t <= n; t++)
                if (into[t] == 0) order[size++] = t;
            for (int k = 0; k < size; k++)
                for (int e = head[order[k]]; e > 0; e = next[e])
                    if (e != closed && --into[ev[e - 1]] == 0) order[size++] = ev[e - 1];
            if (size == n) chosen[closed] = 1;
        }
        found = 0;
        for (int e = 1; e <= m; e++)
            if (chosen[e]) good[found++] = e;
    }
    free(head);
    free(next);
    free(count);
    free(state);
    free(came);
    free(at);
    free(stack);
    free(loop);
    free(into);
    free(order);
    free(chosen);
    return found;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* eu = (int*)malloc(sizeof(int) * (m + 1));
    int* ev = (int*)malloc(sizeof(int) * (m + 1));
    int* good = (int*)malloc(sizeof(int) * (m + 1));
    for (int i = 0; i < m; i++) scanf("%d %d", &eu[i], &ev[i]);
    int k = roads_to_close(n, m, eu, ev, good);
    printf("%d", k);
    for (int i = 0; i < k; i++) printf(" %d", good[i]);
    printf("\n");
    free(eu);
    free(ev);
    free(good);
    return 0;
}
