#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long a, lo, hi;
} Step;

static const Step NOTHING = {0, -1000000000000000000LL, 1000000000000000000LL};

/* first f, then g */
static Step join_steps(Step f, Step g) {
    /* TODO: your code here */
    return NOTHING;
}


/* a and h are indexed 1..n, road i joins from[i] and to[i], op j is ops[j]. Writes the answers of kind 2
   to out and returns how many there are. */
int answer_trips(int n, const int* a, const int* h, const int* from, const int* to, int q,
                 int (*ops)[4], long long* out) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
