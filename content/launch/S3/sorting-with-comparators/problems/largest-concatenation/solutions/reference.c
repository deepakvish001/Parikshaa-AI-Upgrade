#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Every number is a pointer into 1 big buffer plus its length. The compare function checks
   a + b against b + a place by place, without building them. */
typedef struct {
    const char *s;
    size_t len;
} Num;

static int cmp_num(const void *pa, const void *pb) {
    const Num *a = pa, *b = pb;
    size_t total = a->len + b->len;
    for (size_t i = 0; i < total; i++) {
        char x = i < a->len ? a->s[i] : b->s[i - a->len];
        char y = i < b->len ? b->s[i] : a->s[i - b->len];
        if (x != y) return x > y ? -1 : 1;
    }
    return 0;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char *buf = malloc(500000 + (size_t)n + 16);
    Num *nums = malloc(sizeof(Num) * (size_t)n);
    size_t used = 0;
    for (int i = 0; i < n; i++) {
        if (scanf("%s", buf + used) != 1) return 0;
        nums[i].s = buf + used;
        nums[i].len = strlen(buf + used);
        used += nums[i].len + 1;
    }
    qsort(nums, (size_t)n, sizeof(Num), cmp_num);
    if (nums[0].s[0] == '0') {
        puts("0");
        return 0;
    }
    char *out = malloc(used + 2);
    size_t len = 0;
    for (int i = 0; i < n; i++) {
        memcpy(out + len, nums[i].s, nums[i].len);
        len += nums[i].len;
    }
    out[len++] = '\n';
    fwrite(out, 1, len, stdout);
    return 0;
}
