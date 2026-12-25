#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long hidden_n, hidden_s, hidden_len, limit, used;

static int ask(int bed) {
    if (++used > limit) {
        printf("Too many questions\n");
        exit(0);
    }
    return ((bed - hidden_s) % hidden_n + hidden_n) % hidden_n < hidden_len;
}

/* low is the number L. ask(i) is 1 if the button of bed i is dead. Write the first and the last dead bed. */
void find_dead(int n, int low, int* first, int* last) {
    /* TODO: your code here */
    *first = 1;
    *last = 1;
}

int main(void) {
    int n, low, s, length;
    if (scanf("%d %d %d %d", &n, &low, &s, &length) != 4) return 0;
    int bits = 0;
    while ((1LL << bits) < low) bits++;
    hidden_n = n;
    hidden_s = s;
    hidden_len = length;
    limit = ((long long)n + low - 1) / low + 2 * bits;
    /* call your function and print */
    return 0;
}
