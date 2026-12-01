#include <stdio.h>
#include <stdlib.h>

/* The line of dabbas is a queue made of two crates (stacks) on arrays of size q.
   in_s: crate A, where new dabbas go on top. out_s: crate B, its top is the oldest dabba. */
int *in_s, *out_s;
int in_top = 0, out_top = 0;
long long moves = 0;

void push_dabba(int x) {
    in_s[in_top++] = x;
}

/* Return the number of the oldest dabba and remove it, or -1 if there is no dabba. */
int pop_dabba(void) {
    if (out_top == 0) {
        /* Crate B is empty: move every dabba of crate A, top first. */
        while (in_top > 0) {
            out_s[out_top++] = in_s[--in_top];
            moves++;
        }
    }
    if (out_top == 0) return -1;
    return out_s[--out_top];
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    in_s = malloc(sizeof(int) * (q + 1));
    out_s = malloc(sizeof(int) * (q + 1));
    char op[4];
    for (int i = 0; i < q; i++) {
        scanf("%3s", op);
        if (op[0] == '+') {
            int x;
            scanf("%d", &x);
            push_dabba(x);
        } else {
            int x = pop_dabba();
            if (x == -1) printf("EMPTY\n");
            else printf("%d\n", x);
        }
    }
    printf("%lld\n", moves);
    return 0;
}
