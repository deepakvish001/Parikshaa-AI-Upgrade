#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static char buf[1 << 18];
static long long nums[10000];
static long long sums[10000];

/* Read the numbers written on one line into nums. Return how many (0 for an empty line). */
int parse_line(const char *line, long long *nums) {
    int c = 0;
    const char *p = line;
    char *end;
    while (1) {
        while (*p == ' ') p++;
        if (*p == '\0' || *p == '\n' || *p == '\r') break;
        nums[c] = strtoll(p, &end, 10);
        c++;
        p = end;
    }
    return c;
}

/* The sum of c numbers, in 64 bits. */
long long sum_of(const long long *nums, int c) {
    long long total = 0;
    for (int i = 0; i < c; i++) total += nums[i];
    return total;
}

/* The line number (counted from 1) of the largest sum. Strict > keeps the first one on a tie. */
int best_line(const long long *sums, int t) {
    int best = 0;
    for (int k = 1; k < t; k++) {
        if (sums[k] > sums[best]) best = k;
    }
    return best + 1;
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
