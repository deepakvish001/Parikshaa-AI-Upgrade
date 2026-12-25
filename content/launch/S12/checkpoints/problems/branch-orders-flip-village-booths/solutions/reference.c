#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int sz_, height_;
static int *on_, *both_, *none_, *lazy_;
static void flip_node(int i, int length) {
    on_[i] = length - on_[i];
    int t = both_[i];
    both_[i] = none_[i];
    none_[i] = t;
    if (i < sz_) lazy_[i] ^= 1;
}
static void push_down(int leaf) {
    for (int h = height_; h > 0; h--) {
        int i = leaf >> h;
        if (lazy_[i]) {
            flip_node(2 * i, 1 << (h - 1));
            flip_node(2 * i + 1, 1 << (h - 1));
            lazy_[i] = 0;
        }
    }
}
static void join_node(int i) {
    on_[i] = on_[2 * i] + on_[2 * i + 1];
    both_[i] = both_[2 * i] + both_[2 * i + 1];
    none_[i] = none_[2 * i] + none_[2 * i + 1];
}
static void pull_up(int leaf) {
    for (int i = leaf >> 1, length = 2; i > 0; i >>= 1, length *= 2) {
        join_node(i);
        if (lazy_[i]) {
            on_[i] = length - on_[i];
            int t = both_[i];
            both_[i] = none_[i];
            none_[i] = t;
        }
    }
}
/* parent[i] for i = 2..n; requests[k] is {kind, v}. Writes the answers of kind 2 and returns how many. */
int booth_groups(int n, const int* parent, const char* open, int q, int requests[][2], int* answers) {
    int* span = (int*)malloc((n + 1) * sizeof(int));
    int* start = (int*)calloc(n + 1, sizeof(int));
    int* spot = (int*)malloc((n + 1) * sizeof(int));
    for (int v = 1; v <= n; v++) span[v] = spot[v] = 1;
    for (int v = n; v > 1; v--) span[parent[v]] += span[v];
    for (int v = 2; v <= n; v++) {
        start[v] = spot[parent[v]];
        spot[parent[v]] += span[v];
        spot[v] = start[v] + 1;
    }
    sz_ = 1;
    height_ = 0;
    while (sz_ < n) sz_ *= 2, height_++;
    on_ = (int*)calloc(2 * sz_, sizeof(int));
    both_ = (int*)calloc(2 * sz_, sizeof(int));
    none_ = (int*)calloc(2 * sz_, sizeof(int));
    lazy_ = (int*)calloc(sz_, sizeof(int));
    for (int v = 1; v <= n; v++) {
        int leaf = sz_ + start[v];
        int mine = open[v - 1] - '0';
        int above = v > 1 ? open[parent[v] - 1] - '0' : 0;
        on_[leaf] = mine;
        both_[leaf] = mine & above;
        none_[leaf] = (1 - mine) & (1 - above);
    }
    for (int i = sz_ - 1; i > 0; i--) join_node(i);
    int found = 0;
    for (int k = 0; k < q; k++) {
        int kind = requests[k][0], v = requests[k][1];
        int first = sz_ + start[v], last = first + span[v] - 1;
        push_down(first);
        push_down(last);
        int opened = 0, links = 0;
        for (int lo = first, hi = last + 1, length = 1; lo < hi; lo >>= 1, hi >>= 1, length *= 2) {
            if (lo & 1) {
                if (kind == 1) flip_node(lo, length);
                else opened += on_[lo], links += both_[lo];
                lo++;
            }
            if (hi & 1) {
                --hi;
                if (kind == 1) flip_node(hi, length);
                else opened += on_[hi], links += both_[hi];
            }
        }
        if (kind == 1) {
            pull_up(first);
            pull_up(last);
        }
        push_down(first);
        int mine = on_[first];
        int above = mine ? both_[first] : 1 - none_[first];
        if (kind == 1) {
            above ^= 1;
            both_[first] = mine & above;
            none_[first] = (1 - mine) & (1 - above);
            pull_up(first);
        } else {
            answers[found++] = opened - links + (mine & above);
        }
    }
    free(span);
    free(start);
    free(spot);
    return found;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    char* open = (char*)malloc(n + 2);
    scanf("%s", open);
    int* parent = (int*)calloc(n + 1, sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    int (*requests)[2] = malloc(q * sizeof(*requests));
    for (int k = 0; k < q; k++) scanf("%d %d", &requests[k][0], &requests[k][1]);
    int* answers = (int*)malloc(q * sizeof(int));
    int found = booth_groups(n, parent, open, q, requests, answers);
    for (int k = 0; k < found; k++) printf("%d\n", answers[k]);
    return 0;
}
