#include <stdio.h>
#include <stdlib.h>

/* A queue made of two stacks. New batches go on the in-stack; the oldest batch is on top of the out-stack.
   in_g = gcd of everything on the in-stack (0 when it is empty).
   out_g[i] = gcd of out_v[0..i], the out-stack from its bottom up to position i. */
static long long *in_v, *out_v, *out_g;
static int in_top = 0, out_top = 0;
static long long in_g = 0;

long long gcd_of(long long a, long long b) {
    while (b != 0) {
        long long r = a % b;
        a = b;
        b = r;
    }
    return a;
}

void push_batch(long long x) {
    in_v[in_top++] = x;
    in_g = gcd_of(in_g, x);
}

long long pop_batch(void) {
    /* Return the oldest batch and remove it, or -1 if the line is empty. */
    if (out_top == 0) {
        /* Move everything only when the out-stack is empty; the oldest batch lands on top. */
        while (in_top > 0) {
            long long x = in_v[--in_top];
            out_g[out_top] = gcd_of(out_top == 0 ? 0 : out_g[out_top - 1], x);
            out_v[out_top++] = x;
        }
        in_g = 0;
    }
    if (out_top == 0) return -1;
    return out_v[--out_top];
}

long long line_gcd(void) {
    /* gcd of the whole line = gcd(gcd of the in-stack, gcd of the out-stack); an empty line gives 0. */
    return gcd_of(in_g, out_top == 0 ? 0 : out_g[out_top - 1]);
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    in_v = (long long *)malloc(sizeof(long long) * q);
    out_v = (long long *)malloc(sizeof(long long) * q);
    out_g = (long long *)malloc(sizeof(long long) * q);
    char op[4];
    while (q--) {
        scanf("%3s", op);
        if (op[0] == '+') {
            long long x;
            scanf("%lld", &x);
            push_batch(x);
        } else if (op[0] == '-') {
            long long x = pop_batch();
            if (x == -1) puts("EMPTY");
            else printf("%lld\n", x);
        } else {
            printf("%lld\n", line_gcd());
        }
    }
    free(in_v);
    free(out_v);
    free(out_g);
    return 0;
}
