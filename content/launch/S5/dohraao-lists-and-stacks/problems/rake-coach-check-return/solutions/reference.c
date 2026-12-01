#include <stdio.h>
#include <stdlib.h>

/* The rake is a doubly linked list kept in two arrays: prv[x] and nxt[x] are the coaches in front
   of and behind coach x. Coach 0 is the engine (a sentinel) and coach n + 1 a sentinel at the end.
   The pit line is a dead end, so the coaches out are a stack. */
static int n;
static int *prv, *nxt, *pit;
static int top = 0;

void detach_coach(int x) {
    int a = prv[x], b = nxt[x];
    nxt[a] = b; /* unlink x; x keeps prv[x] and nxt[x]: that is where it comes back */
    prv[b] = a;
    pit[top++] = x;
}

/* Returns the coach that came back, or 0 if the pit line was empty. */
int put_back(void) {
    if (top == 0) return 0;
    int x = pit[--top];
    int a = prv[x], b = nxt[x]; /* next to each other again: every later coach is back */
    nxt[a] = x;
    prv[b] = x;
    return x;
}

void neighbours(int x, int *front, int *behind) {
    *front = prv[x];
    *behind = nxt[x] == n + 1 ? 0 : nxt[x];
}

int main(void) {
    int q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    prv = malloc(sizeof(int) * (n + 2));
    nxt = malloc(sizeof(int) * (n + 2));
    pit = malloc(sizeof(int) * (q + 1));
    for (int i = 0; i <= n + 1; i++) {
        prv[i] = i - 1;
        nxt[i] = i + 1;
    }
    for (int i = 0; i < q; i++) {
        char c[4];
        scanf("%3s", c);
        if (c[0] == 'D') {
            int x;
            scanf("%d", &x);
            detach_coach(x);
        } else if (c[0] == 'R') {
            put_back();
        } else {
            int x, a, b;
            scanf("%d", &x);
            neighbours(x, &a, &b);
            printf("%d %d\n", a, b);
        }
    }
    return 0;
}
