#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int kind;
    int i;
    long long value; /* v for kind 1, t for kind 2 */
} Call;


/* i starts from 1. Writes the answers of kind 2 into out and returns how many there are. */
int pair_counts(int n, const int* red, int m, const int* blue, int q, const Call* calls, int* out) {
    /* TODO: your code here */
    return 0;
}

static int red_score[1005], blue_score[30005], result[20005];
static Call call_list[20005];

int main(void) {
    /* read the input, solve, print */
    return 0;
}
