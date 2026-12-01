#include <stdio.h>
#include <stdlib.h>

typedef struct {
    long long d, e;
} Course;

/* Course i takes c[i].d days and must be finished by the end of day c[i].e.
   Courses are done one after another, starting on day 1, each at most once.
   Write the most courses and the fewest total days among the plans with that many courses.
   C has no priority queue: write a small max-heap of long long values. */
void best_plan(Course *c, int n, int *count, long long *days) {
    /* TODO: your code here */
    *count = 0;
    *days = 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
