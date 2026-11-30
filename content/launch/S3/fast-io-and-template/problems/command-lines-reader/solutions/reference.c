#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* We read the whole input into 1 buffer and walk it line by line: a note's text has spaces, and
   only the end of the line says where it stops. A blank line (empty or only spaces) is skipped.
   C has no map, so a name of at most 10 letters becomes a number in base 27 and goes into a small
   open-addressing hash table. Each slot keeps count, total and best (long long), and the note
   as a pointer into the buffer plus its length. */
#define SLOTS (1 << 19)
static unsigned long long key[SLOTS];
static long long cnt[SLOTS], total[SLOTS], best[SLOTS];
static const char *note[SLOTS];
static int note_len[SLOTS];
static char *buf, *out;
static size_t len, olen;

static unsigned long long code_of(const char *s, size_t n) {
    unsigned long long c = 0;
    for (size_t i = 0; i < n; i++) c = c * 27 + (unsigned long long)(s[i] - 'a' + 1);
    return c;
}

static int slot(unsigned long long c) {
    size_t h = (size_t)((c * 11400714819323198485ULL) >> 45);
    while (key[h] != 0 && key[h] != c) h = (h + 1) & (SLOTS - 1);
    key[h] = c;
    return (int)h;
}

static void put(const char *s, size_t n) {
    memcpy(out + olen, s, n);
    olen += n;
    out[olen++] = '\n';
}

static void put_num(long long v) {
    char t[24];
    int n = sprintf(t, "%lld", v);
    put(t, (size_t)n);
}

int main(void) {
    size_t cap = 1 << 20;
    buf = malloc(cap + 1);
    size_t got;
    while ((got = fread(buf + len, 1, cap - len, stdin)) > 0) {
        len += got;
        if (len == cap) buf = realloc(buf, (cap *= 2) + 1);
    }
    buf[len] = '\n';
    size_t p = 0;
    long m = strtol(buf, NULL, 10);
    out = malloc((size_t)(m + 1) * 104);         /* an answer line has at most 101 bytes */
    while (p < len && buf[p] != '\n') p++;
    p++;
    long done = 0;
    while (done < m && p < len) {
        size_t e = p;
        while (buf[e] != '\n') e++;
        size_t a = p;
        p = e + 1;
        while (a < e && buf[a] == ' ') a++;
        if (a == e) continue;                    /* a blank line */
        done++;
        size_t s1 = a;
        while (buf[s1] != ' ') s1++;
        size_t ns = s1 + 1, ne = ns;
        while (ne < e && buf[ne] != ' ') ne++;
        int h = slot(code_of(buf + ns, ne - ns));
        char c0 = buf[a], c1 = buf[a + 1];
        if (c0 == 'n') {                         /* note: the text is the rest of the line */
            note[h] = buf + ne + 1;
            note_len[h] = (int)(e - ne - 1);
        } else if (c0 == 'a') {
            char *q = buf + ne + 1;
            long long k = strtoll(q, &q, 10);
            for (long long j = 0; j < k; j++) {
                long long v = strtoll(q, &q, 10);
                if (cnt[h] == 0 || v > best[h]) best[h] = v;
                cnt[h]++;
                total[h] += v;
            }
        } else if (c0 == 's' && c1 == 'u') {
            put_num(total[h]);
        } else if (c0 == 'm') {
            if (cnt[h] == 0) put("EMPTY", 5);
            else put_num(best[h]);
        } else {
            if (note[h] == NULL) put("NO NOTE", 7);
            else put(note[h], (size_t)note_len[h]);
        }
    }
    fwrite(out, 1, olen, stdout);
    return 0;
}
