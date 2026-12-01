#include <stdio.h>
#include <stdlib.h>

/* Suggested state: a queue made of two stacks on arrays of size q.
   in-stack: in_v[0..in_top-1] and in_g (gcd of everything on it);
   out-stack: out_v[0..out_top-1] and out_g (out_g[i] = gcd of out_v[0..i]). */
long long *in_v, *out_v, *out_g;
int in_top = 0, out_top = 0;
long long in_g = 0;

/* A batch of x rotis joins the back of the line. */
void push_batch(long long x) {
    /* TODO: your code here */
}

/* Remove the oldest batch and return its size, or -1 if the line is empty. */
long long pop_batch(void) {
    /* TODO: your code here */
    return -1;
}

/* Return the gcd of all batches in the line, or 0 if the line is empty. */
long long line_gcd(void) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
