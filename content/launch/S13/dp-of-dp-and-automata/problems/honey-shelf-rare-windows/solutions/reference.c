#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL

typedef struct {
    int bits, size; /* the set of shifts as a bit mask, and how many shifts it has */
    int name[30];   /* places with the same number must hold the same kind */
    long long patterns;
} Group;

static Group group[2000];

static int fits(const int* name, int m, int p) {
    for (int i = 0; i + p < m; i++) {
        if (name[i] != name[i + p]) return 0;
    }
    return 1;
}

static int larger_first(const void* x, const void* y) {
    return ((const Group*)y)->size - ((const Group*)x)->size;
}

long long rare_windows(int n, int m, long long k) {
    int groups = 1;
    for (int i = 0; i < m; i++) group[0].name[i] = i;
    for (int at = 0; at < groups; at++) {
        for (int p = 1; p < m; p++) {
            if (fits(group[at].name, m, p)) continue;
            Group more = group[at];
            for (int i = 0; i + p < m; i++) {
                int a = more.name[i], b = more.name[i + p];
                if (a == b) continue;
                int small = a < b ? a : b, large = a < b ? b : a;
                for (int j = 0; j < m; j++) {
                    if (more.name[j] == large) more.name[j] = small;
                }
            }
            more.bits = more.size = 0;
            for (int q = 1; q < m; q++) {
                if (fits(more.name, m, q)) {
                    more.bits |= 1 << q;
                    more.size++;
                }
            }
            int known = 0;
            for (int g = 0; g < groups && !known; g++) known = group[g].bits == more.bits;
            if (!known) group[groups++] = more;
        }
    }

    /* patterns whose shifts are exactly this set: take away the larger sets */
    qsort(group, groups, sizeof(Group), larger_first);
    for (int g = 0; g < groups; g++) {
        long long amount = 1;
        for (int i = 0; i < m; i++) {
            if (group[g].name[i] == i) amount = amount * k % MOD;
        }
        for (int h = 0; h < g; h++) {
            if ((group[h].bits & group[g].bits) == group[g].bits) {
                amount = (amount + MOD - group[h].patterns) % MOD;
            }
        }
        group[g].patterns = amount;
    }

    int last = n - m;
    long long answer = 0;
    long long* before = (long long*)malloc((last + 1) * sizeof(long long));
    for (int g = 0; g < groups; g++) {
        int shifts[30], many = 0;
        for (int p = 1; p < m; p++) {
            if (group[g].bits >> p & 1) shifts[many++] = p;
        }
        /* before[i]: rows of i jars after which the pattern can stand without having appeared */
        long long carried = 0; /* before[i-1] and the terms of its shifts */
        for (int i = 0; i <= last; i++) {
            long long back = 0;
            for (int s = 0; s < many && shifts[s] <= i; s++) back += before[i - shifts[s]];
            back %= MOD;
            long long value = k * carried % MOD + MOD - back;
            if (i == 0) value++;
            if (i >= m) value += MOD - before[i - m];
            before[i] = value % MOD;
            carried = (before[i] + back) % MOD;
        }
        long long once = 0;
        for (int i = 0; i <= last; i++) once = (once + before[i] * before[last - i]) % MOD;
        answer = (answer + group[g].patterns * once) % MOD;
    }
    free(before);
    return answer;
}

int main(void) {
    int n, m;
    long long k;
    if (scanf("%d %d %lld", &n, &m, &k) != 3) return 0;
    printf("%lld\n", rare_windows(n, m, k));
    return 0;
}
