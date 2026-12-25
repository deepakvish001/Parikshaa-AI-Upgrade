#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long add, low, high;
} Block;

static long long clamp_to(long long x, long long low, long long high) {
    return x < low ? low : (x > high ? high : x);
}

static Block join(Block a, Block b) {
    Block c = {a.add + b.add, clamp_to(a.low + b.add, b.low, b.high), clamp_to(a.high + b.add, b.low, b.high)};
    return c;
}
/* ops[4k..4k+3] is {1, i, v, 0} or {2, l, r, g}. Writes the answers and returns how many there are. */
int smallest_starts(int n, long long H, const long long* d, int q, const long long* ops, long long* answers) {
    int size = 1;
    while (size < n) size *= 2;
    Block* tree = (Block*)malloc(2 * size * sizeof(Block));
    Block same = {0, 0, H};
    for (int k = size; k < 2 * size; k++) {
        tree[k] = same;
        if (k - size < n) tree[k].add = d[k - size];
    }
    for (int k = size - 1; k > 0; k--) tree[k] = join(tree[2 * k], tree[2 * k + 1]);
    int count_out = 0;
    for (int t = 0; t < q; t++) {
        const long long* op = ops + 4 * t;
        if (op[0] == 1) {
            int k = size + (int)op[1] - 1;
            tree[k].add = op[2];
            for (k /= 2; k; k /= 2) tree[k] = join(tree[2 * k], tree[2 * k + 1]);
            continue;
        }
        long long g = op[3];
        Block left = same, right = same;
        for (int lo = (int)op[1] - 1 + size, hi = (int)op[2] + size; lo < hi; lo /= 2, hi /= 2) {
            if (lo & 1) left = join(left, tree[lo++]);
            if (hi & 1) right = join(tree[--hi], right);
        }
        Block whole = join(left, right);
        long long answer;
        if (g > whole.high) answer = -1;
        else if (g <= whole.low) answer = 0;
        else answer = g - whole.add > 0 ? g - whole.add : 0;
        answers[count_out++] = answer;
    }
    free(tree);
    return count_out;
}

int main(void) {
    int n, q;
    long long H;
    if (scanf("%d %d %lld", &n, &q, &H) != 3) return 0;
    long long* d = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &d[i]);
    long long* ops = (long long*)calloc(4 * (size_t)q, sizeof(long long));
    for (int t = 0; t < q; t++) {
        long long* op = ops + 4 * t;
        scanf("%lld %lld %lld", &op[0], &op[1], &op[2]);
        if (op[0] == 2) scanf("%lld", &op[3]);
    }
    long long* answers = (long long*)malloc(q * sizeof(long long));
    int total = smallest_starts(n, H, d, q, ops, answers);
    for (int i = 0; i < total; i++) printf("%lld\n", answers[i]);
    free(d);
    free(ops);
    free(answers);
    return 0;
}
