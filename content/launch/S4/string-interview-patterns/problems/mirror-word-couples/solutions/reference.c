#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* All words are kept in 1 buffer; word i is buf[st[i] .. st[i] + ln[i] - 1].
   A hash table maps a string to how many words equal it. A key is stored as (pointer, length). */
static char *buf;
static int *st, *ln;
static const char **kp;   /* key pointer per slot, NULL = empty */
static int *kl;           /* key length per slot */
static long long *kc;     /* how many words equal this key */
static unsigned cap;

static unsigned str_hash(const char *p, int len) {
    unsigned h = 2166136261u;   /* FNV-1a */
    for (int i = 0; i < len; i++) {
        h ^= (unsigned char)p[i];
        h *= 16777619u;
    }
    return h;
}

static unsigned find_slot(const char *p, int len) {
    unsigned h = str_hash(p, len) & (cap - 1);
    while (kp[h] != NULL && !(kl[h] == len && memcmp(kp[h], p, (size_t)len) == 0)) h = (h + 1) & (cap - 1);
    return h;
}

static int is_mirror(const char *s, int a, int b) {
    while (a < b) {
        if (s[a] != s[b]) return 0;
        a++;
        b--;
    }
    return 1;
}

int main(void) {
    static char line[1024];
    if (!fgets(line, sizeof line, stdin)) return 0;
    int n = atoi(line);
    buf = malloc(200000 + 16);
    st = malloc(sizeof(int) * (size_t)n);
    ln = malloc(sizeof(int) * (size_t)n);
    int used = 0;
    /* 1 word per line; a blank line is the empty word (so read lines, not tokens) */
    for (int i = 0; i < n; i++) {
        int len = 0;
        if (fgets(line, sizeof line, stdin)) {
            len = (int)strlen(line);
            while (len > 0 && (line[len - 1] == '\n' || line[len - 1] == '\r')) len--;
        }
        memcpy(buf + used, line, (size_t)len);
        st[i] = used;
        ln[i] = len;
        used += len;
    }
    cap = 1;
    while (cap < 2u * (unsigned)(n + 1)) cap <<= 1;
    kp = calloc(cap, sizeof(char *));
    kl = calloc(cap, sizeof(int));
    kc = calloc(cap, sizeof(long long));
    for (int i = 0; i < n; i++) {
        unsigned h = find_slot(buf + st[i], ln[i]);
        if (kp[h] == NULL) {
            kp[h] = buf + st[i];
            kl[h] = ln[i];
        }
        kc[h]++;
    }
    char back[256];
    long long total = 0;
    for (int i = 0; i < n; i++) {
        const char *w = buf + st[i];
        int L = ln[i];
        for (int t = 0; t < L; t++) back[t] = w[L - 1 - t];
        /* w on the LEFT: the rest w[k..] is a mirror word, the partner is reverse(w[0..k-1]) = back[L-k..] */
        for (int k = 0; k <= L; k++) {
            if (is_mirror(w, k, L - 1)) {
                unsigned h = find_slot(back + L - k, k);
                if (kp[h] != NULL) total += kc[h];
            }
        }
        /* w on the RIGHT: the head w[0..m-1] is a mirror word, the partner is reverse(w[m..]) = back[0..L-m-1] */
        for (int m = 1; m <= L; m++) {
            if (is_mirror(w, 0, m - 1)) {
                unsigned h = find_slot(back, L - m);
                if (kp[h] != NULL) total += kc[h];
            }
        }
        if (is_mirror(w, 0, L - 1)) total -= 1;
    }
    printf("%lld\n", total);
    return 0;
}
