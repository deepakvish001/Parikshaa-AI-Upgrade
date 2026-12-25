#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int names[100005];
static long long used = 0, limit_q = 0;

int same(int i, int j) {
    if (++used > limit_q) {
        puts("Too many questions");
        exit(0);
    }
    return names[i - 1] == names[j - 1];
}

int find_tip(int n) {
    static int line[100005], spare[100005];
    int length = 0, extra = 0;
    for (int tip = 1; tip <= n; tip++) {
        if (length > 0 && same(tip, line[length - 1])) {
            spare[extra++] = tip;
        } else {
            line[length++] = tip;
            if (extra > 0) line[length++] = spare[--extra];
        }
    }
    int candidate = line[length - 1];
    while (length > 0) {
        int last = line[--length];
        if (last == candidate || same(last, candidate)) {
            if (length > 0) length--;
            else spare[extra++] = last;
        } else {
            if (extra == 0) return -1;
            extra--;
        }
    }
    return extra == 0 ? -1 : candidate;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) if (scanf("%d", &names[i]) != 1) return 0;
    limit_q = 3LL * n / 2;
    int tip = find_tip(n);
    if (tip == -1) puts("-1");
    else if (tip >= 1 && tip <= n) printf("%d\n", names[tip - 1]);
    else puts("no such tip");
    return 0;
}
