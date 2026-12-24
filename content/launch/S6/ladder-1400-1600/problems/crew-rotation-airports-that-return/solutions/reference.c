#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* nxt[i] is the next airport of i, for i = 1..n. Returns the home airports and writes the loops. */
int return_loops(int n, const int* nxt, int* loop_count) {
    int* landing = (int*)calloc(n + 1, sizeof(int));
    int* todo = (int*)malloc(sizeof(int) * (n + 1));
    int top = 0, home = 0, loops = 0;
    for (int i = 1; i <= n; i++) landing[nxt[i]]++;
    for (int i = 1; i <= n; i++)
        if (landing[i] == 0) todo[top++] = i;
    while (top > 0) {
        int b = nxt[todo[--top]];
        landing[b]--;
        if (landing[b] == 0) todo[top++] = b;
    }
    for (int s = 1; s <= n; s++) {
        if (landing[s] <= 0) continue;
        loops++;
        int at = s;
        while (landing[at] > 0) {
            landing[at] = 0;
            home++;
            at = nxt[at];
        }
    }
    free(landing);
    free(todo);
    *loop_count = loops;
    return home;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* nxt = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &nxt[i]);
    int loops;
    int home = return_loops(n, nxt, &loops);
    printf("%d %d\n", home, loops);
    free(nxt);
    return 0;
}
