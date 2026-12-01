#include <stdio.h>
#include <stdlib.h>

typedef struct { long long l, r; } Show;

/* A show runs in every minute from l to r, both included. Fill ans[j], for each time times[j] (in the
   given order), with the length r - l + 1 of the shortest show running at that minute, or -1 if no
   show is running. */
void shortest_shows(Show *shows, int n, long long *times, int q, long long *ans) {
    /* TODO: your code here */
    for (int j = 0; j < q; j++) ans[j] = 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
