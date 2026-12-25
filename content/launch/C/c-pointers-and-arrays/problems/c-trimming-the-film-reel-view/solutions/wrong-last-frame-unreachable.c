#include <stdio.h>

struct Slice {
    const int *ptr;
    int len;
};

struct Slice cut(struct Slice s, int from, int count) {
    struct Slice r;
    if (from >= s.len && from > 1) {
        r.ptr = s.ptr;
        r.len = 0;
        return r;
    }
    int left = s.len - (from - 1);
    r.ptr = s.ptr + (from - 1);
    r.len = count < left ? count : left;
    return r;
}

long long total(struct Slice s) {
    long long sum = 0;
    for (const int *p = s.ptr; p < s.ptr + s.len; p++) sum += *p;
    return sum;
}

static int reel[2005];

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < n; i++)
        if (scanf("%d", &reel[i]) != 1) return 0;
    struct Slice whole = {reel, n};
    struct Slice view = whole;
    while (q--) {
        int kind;
        if (scanf("%d", &kind) != 1) return 0;
        if (kind == 1) {
            int from, count;
            if (scanf("%d %d", &from, &count) != 2) return 0;
            view = cut(view, from, count);
        } else if (kind == 2) {
            int pos, value;
            if (scanf("%d %d", &pos, &value) != 2) return 0;
            reel[pos - 1] = value;
        } else {
            view = whole;
        }
        if (view.len == 0)
            printf("0\n");
        else
            printf("%d %d %d %lld\n", view.len, view.ptr[0], view.ptr[view.len - 1], total(view));
    }
    return 0;
}
