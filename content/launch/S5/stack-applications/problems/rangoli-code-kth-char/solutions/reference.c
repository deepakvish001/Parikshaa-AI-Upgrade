#include <stdio.h>
#include <string.h>

#define CAP 2000000000000000000LL
#define MAXN 200005

static char s[MAXN];
static int match_[MAXN], st_open[MAXN];
static long long body[MAXN], st_before[MAXN], st_mult[MAXN];

/* k * len, capped at CAP without overflow (k <= 999). */
static long long cap_mul(long long k, long long len) {
    if (len > CAP / k) return CAP;
    return k * len < CAP ? k * len : CAP;
}

/* One pass with an explicit stack; fills match_ and body, returns the decoded length. */
static long long block_lengths(int n) {
    int top = 0;
    long long cur = 0, k = 0;
    for (int i = 0; i < n; i++) {
        char c = s[i];
        if (c >= '0' && c <= '9') {
            k = k * 10 + (c - '0');
        } else if (c == '[') {
            st_open[top] = i; st_before[top] = cur; st_mult[top] = k; top++;
            cur = 0;
            k = 0;
        } else if (c == ']') {
            top--;
            int o = st_open[top];
            match_[o] = i;
            body[o] = cur;
            long long v = st_before[top] + cap_mul(st_mult[top], cur);
            cur = v < CAP ? v : CAP;
        } else {
            cur = cur + 1 < CAP ? cur + 1 : CAP;
        }
    }
    return cur;
}

static char kth_char(long long p) {
    int n = (int)strlen(s);
    long long total = block_lengths(n);
    if (p > total) return '-';
    int i = 0;
    while (1) {
        char c = s[i];
        if (c >= 'a' && c <= 'z') {
            if (p == 1) return c;
            p--;
            i++;
            continue;
        }
        long long k = 0;
        while (s[i] >= '0' && s[i] <= '9') k = k * 10 + (s[i++] - '0');
        int o = i;
        long long size = cap_mul(k, body[o]);
        if (p <= size) {
            p = (p - 1) % body[o] + 1;
            i = o + 1;
        } else {
            p -= size;
            i = match_[o] + 1;
        }
    }
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long p;
        scanf("%200004s %lld", s, &p);
        printf("%c\n", kth_char(p));
    }
    return 0;
}
