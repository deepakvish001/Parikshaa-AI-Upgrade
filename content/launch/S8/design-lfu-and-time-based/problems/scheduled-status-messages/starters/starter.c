#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int unused; } Plan;
Plan* plan_new(void) { return NULL; }
int schedule(Plan* p, int person, int time, int status) { return 0; }
int cancel(Plan* p, int person, int time) { return 0; }
int status_at(Plan* p, int person, int time) { return 0; }

int main(void) {
    /* read the input, solve, print */
    return 0;
}
