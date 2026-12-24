#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static void reach(int n, int start, const int* head, const int* next, const int* to, char* seen) {
    int* todo = (int*)malloc(sizeof(int) * (n + 1));
    int size = 1;
    seen[start] = 1;
    todo[0] = start;
    for (int k = 0; k < size; k++)
        for (int e = head[todo[k]]; e > 0; e = next[e])
            if (!seen[to[e]]) {
                seen[to[e]] = 1;
                todo[size++] = to[e];
            }
    free(todo);
}

/* line i goes eu[i] -> ev[i]. Returns -1 for no route, else the count, with the list in critical. */
int must_pass(int n, int m, const int* eu, const int* ev, int* critical) {
    int* head = (int*)calloc(n + 1, sizeof(int));
    int* back = (int*)calloc(n + 1, sizeof(int));
    int* next = (int*)malloc(sizeof(int) * (m + 1));
    int* to = (int*)malloc(sizeof(int) * (m + 1));
    int* bnext = (int*)malloc(sizeof(int) * (m + 1));
    int* bto = (int*)malloc(sizeof(int) * (m + 1));
    int* waiting = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)malloc(sizeof(int) * (n + 1));
    int* place = (int*)malloc(sizeof(int) * (n + 1));
    int* route = (int*)malloc(sizeof(int) * (n + 1));
    char* from = (char*)calloc(n + 1, 1);
    char* reaches = (char*)calloc(n + 1, 1);
    for (int i = 0; i < m; i++) {
        int e = i + 1;
        to[e] = ev[i];
        next[e] = head[eu[i]];
        head[eu[i]] = e;
        bto[e] = eu[i];
        bnext[e] = back[ev[i]];
        back[ev[i]] = e;
        waiting[ev[i]]++;
    }
    int size = 0;
    for (int i = 1; i <= n; i++)
        if (waiting[i] == 0) order[size++] = i;
    for (int k = 0; k < size; k++)
        for (int e = head[order[k]]; e > 0; e = next[e])
            if (--waiting[to[e]] == 0) order[size++] = to[e];
    reach(n, 1, head, next, to, from);
    reach(n, n, back, bnext, bto, reaches);
    int count = -1;
    if (from[n]) {
        int length = 0, far = 0;
        count = 0;
        for (int i = 0; i <= n; i++) place[i] = -1;
        for (int k = 0; k < size; k++) {
            int v = order[k];
            if (from[v] && reaches[v]) {
                place[v] = length;
                route[length++] = v;
            }
        }
        for (int i = 0; i < length; i++) {
            int v = route[i];
            if (far <= i && v != 1 && v != n) critical[count++] = v;
            for (int e = head[v]; e > 0; e = next[e])
                if (place[to[e]] > far) far = place[to[e]];
        }
    }
    free(head);
    free(back);
    free(next);
    free(to);
    free(bnext);
    free(bto);
    free(waiting);
    free(order);
    free(place);
    free(route);
    free(from);
    free(reaches);
    return count;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* eu = (int*)malloc(sizeof(int) * (m + 1));
    int* ev = (int*)malloc(sizeof(int) * (m + 1));
    for (int i = 0; i < m; i++) scanf("%d %d", &eu[i], &ev[i]);
    int* critical = (int*)malloc(sizeof(int) * (n + 1));
    int k = must_pass(n, m, eu, ev, critical);
    printf("%d", k);
    for (int i = 0; i < k; i++) printf(" %d", critical[i]);
    printf("\n");
    free(eu);
    free(ev);
    free(critical);
    return 0;
}
