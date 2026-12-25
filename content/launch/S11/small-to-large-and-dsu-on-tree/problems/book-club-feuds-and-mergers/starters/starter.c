#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* event i is (t[i], a[i], b[i]). Write Y or N for each event into out, then '\0'. */
void answer_events(int n, int q, const int* t, const int* a, const int* b, char* out) {
    /* TODO: your code here */
    for (int i = 0; i < q; i++) out[i] = 'Y';
    out[q] = '\0';
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
