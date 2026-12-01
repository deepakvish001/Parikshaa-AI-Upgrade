#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static char buf[1 << 18];
static long long nums[10000];
static long long sums[10000];

/* Read the numbers written on one line into nums. Return how many (0 for an empty line).
   Tip: strtoll(p, &end, 10) reads one number and sets end just after it. */
int parse_line(const char *line, long long *nums) {
    int c = 0;
    /* TODO: your code here */
    return c;
}

/* Return the sum of c numbers. Think about how big it can get. */
long long sum_of(const long long *nums, int c) {
    /* TODO: your code here */
    return 0;
}

/* Return the line number (counted from 1) of the largest sum; the first one on a tie. */
int best_line(const long long *sums, int t) {
    /* TODO: your code here */
    return 1;
}

int main(void) {
    int t;
    if (!fgets(buf, sizeof buf, stdin)) return 0;
    t = atoi(buf);
    for (int k = 0; k < t; k++) {
        if (!fgets(buf, sizeof buf, stdin)) buf[0] = '\0';
        int c = parse_line(buf, nums);
        sums[k] = sum_of(nums, c);
        printf("%d %lld\n", c, sums[k]);
    }
    printf("%d\n", best_line(sums, t));
    return 0;
}
