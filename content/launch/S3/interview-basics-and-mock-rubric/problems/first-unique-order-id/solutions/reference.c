#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Ids are strings of up to 8 digits. An open-addressing hash table maps an id to its
   count; q holds table slots in first-arrival order, and head skips repeated ids. */
#define CAP (1 << 18)
static char keys[CAP][9];
static int used[CAP], cnt[CAP], q[80000];

static unsigned hash(const char *s) {
    unsigned h = 2166136261u;
    for (; *s; s++) h = (h ^ (unsigned char)*s) * 16777619u;
    return h;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char x[16];
    char *buf = malloc((size_t)n * 10 + 16), *p = buf;
    int head = 0, tail = 0;
    for (int t = 0; t < n; t++) {
        if (scanf("%15s", x) != 1) return 0;
        unsigned h = hash(x) & (CAP - 1);
        while (used[h] && strcmp(keys[h], x) != 0) h = (h + 1) & (CAP - 1);
        if (!used[h]) {
            used[h] = 1;
            strcpy(keys[h], x);
        }
        if (++cnt[h] == 1) q[tail++] = h;
        while (head < tail && cnt[q[head]] > 1) head++;
        const char *ans = head < tail ? keys[q[head]] : "NONE";
        size_t len = strlen(ans);
        memcpy(p, ans, len);
        p += len;
        *p++ = '\n';
    }
    fwrite(buf, 1, p - buf, stdout);
    return 0;
}
