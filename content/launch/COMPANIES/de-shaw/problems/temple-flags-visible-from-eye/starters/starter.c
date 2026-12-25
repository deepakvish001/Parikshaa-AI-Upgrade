#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int size_t_;
static int top_[1 << 19], seen_[1 << 19];
static int count_from(int node, int eye) {
    int total = 0;
    while (1) {
        if (top_[node] <= eye) return total;
        if (node >= size_t_) return total + 1;
        int left = 2 * node;
        if (top_[left] <= eye) node = left + 1;
        else { total += seen_[node] - seen_[left]; node = left; }
    }
}
static void pull(int node) {
    int left = 2 * node;
    top_[node] = top_[left] > top_[left + 1] ? top_[left] : top_[left + 1];
    seen_[node] = seen_[left] + count_from(left + 1, top_[left]);
}
/* events are {1, i, v} or {2, l, e}. Writes the answers of type 2 and returns how many. */
int count_seen(int n, const int* heights, int q, int (*events)[3], int* answers) {
    /* TODO: your code here */
    return 0;
}
int main(void) {
    /* read the input, solve, print */
    return 0;
}
