#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* C has no hash map, so we write a small one. A name has 1 to 8 lowercase letters, so it fits in
   1 number: each letter is a digit from 1 to 26 in base 27. The table uses open addressing and
   never deletes a slot; instead it keeps kinds, the number of names whose count is at least 1,
   and changes it when a count goes from 0 to positive or from positive to 0. */
#define CAP (1 << 18)
static unsigned long long keys[CAP];
static int cnt[CAP];
static char used[CAP];

static unsigned long long code(const char *s) {
    unsigned long long c = 0;
    for (; *s; s++) c = c * 27 + (unsigned long long)(*s - 'a' + 1);
    return c;
}

static int slot(unsigned long long k) {
    unsigned long long h = k * 0x9E3779B97F4A7C15ULL;
    int i = (int)(h >> 46);
    while (used[i] && keys[i] != k) i = (i + 1) & (CAP - 1);
    if (!used[i]) {
        used[i] = 1;
        keys[i] = k;
        cnt[i] = 0;
    }
    return i;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    char *out = malloc((size_t)q * 12 + 16);
    size_t len = 0;
    int kinds = 0;
    char cmd[8], t[16];
    for (int i = 0; i < q; i++) {
        if (scanf("%7s", cmd) != 1) return 0;
        if (cmd[0] == 'k') {
            len += sprintf(out + len, "%d\n", kinds);
            continue;
        }
        if (scanf("%15s", t) != 1) return 0;
        int s = slot(code(t));
        if (cmd[0] == 'a') {
            len += sprintf(out + len, "%d\n", cnt[s]);
            continue;
        }
        int x;
        if (scanf("%d", &x) != 1) return 0;
        if (cmd[0] == 'g') {
            if (cnt[s] == 0) kinds++;
            cnt[s] += x;
        } else {
            int got = cnt[s] < x ? cnt[s] : x;
            if (got > 0 && cnt[s] == got) kinds--;
            cnt[s] -= got;
            len += sprintf(out + len, "%d\n", got);
        }
    }
    fwrite(out, 1, len, stdout);
    free(out);
    return 0;
}
