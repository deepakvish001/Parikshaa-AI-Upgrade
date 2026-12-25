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
    size_t_ = 1;
    while (size_t_ < n) size_t_ *= 2;
    for (int i = 0; i < n; i++) { top_[size_t_ + i] = heights[i]; seen_[size_t_ + i] = 1; }
    for (int node = size_t_ - 1; node > 0; node--) pull(node);
    int count = 0;
    for (int k = 0; k < q; k++) {
        int node = size_t_ + events[k][1] - 1;
        if (events[k][0] == 1) {
            top_[node] = events[k][2];
            for (node /= 2; node > 0; node /= 2) pull(node);
            continue;
        }
        int eye = events[k][2], total = 0;
        while (node > 0) {
            total += count_from(node, eye);
            if (top_[node] > eye) eye = top_[node];
            while (node & 1) node /= 2;
            if (node > 0) node++;
        }
        answers[count++] = total;
    }
    return count;
}
int main(void) {
    static int heights[200005], events[100005][3], answers[100005];
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &heights[i]);
    for (int k = 0; k < q; k++) scanf("%d %d %d", &events[k][0], &events[k][1], &events[k][2]);
    int count = count_seen(n, heights, q, events, answers);
    for (int i = 0; i < count; i++) printf("%d\n", answers[i]);
    return 0;
}
