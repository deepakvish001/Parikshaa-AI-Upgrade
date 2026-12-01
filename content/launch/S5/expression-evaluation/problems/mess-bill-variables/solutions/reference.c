#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MAXN 200005
#define HSIZE (1 << 16)

/* A name has at most 10 letters, so it fits in one 64-bit key (base 27). Open addressing table. */
static unsigned long long hkey[HSIZE];
static long long hval[HSIZE];
static char hused[HSIZE];

static unsigned long long key_of(const char *s, int len) {
    unsigned long long k = 0;
    for (int i = 0; i < len; i++) k = k * 27 + (unsigned long long)(s[i] - 'a' + 1);
    return k;
}

static int slot_of(unsigned long long k) {
    unsigned long long h = (k * 0x9E3779B97F4A7C15ULL) >> 48;
    int i = (int)(h & (HSIZE - 1));
    while (hused[i] && hkey[i] != k) i = (i + 1) & (HSIZE - 1);
    return i;
}

static long long nums[MAXN];
static char ops[MAXN];
static int ntop, otop;

static int prec_of(char op) { return op == '*' ? 2 : 1; }

static void apply_top(void) {
    char op = ops[--otop];
    long long b = nums[--ntop];
    long long a = nums[--ntop];
    nums[ntop++] = op == '+' ? a + b : op == '-' ? a - b : a * b;
}

/* Runs one line "name=expr", stores the value of the name and returns it. */
long long run_line(const char *line) {
    const char *eq = strchr(line, '=');
    const char *s = eq + 1;
    int n = (int)strlen(s), i = 0;
    ntop = otop = 0;
    while (i < n) {
        char c = s[i];
        if (c >= '0' && c <= '9') {
            long long x = 0;
            while (i < n && s[i] >= '0' && s[i] <= '9') x = x * 10 + (s[i++] - '0');
            nums[ntop++] = x;
            continue;
        }
        if (c >= 'a' && c <= 'z') {
            int j = i;
            while (j < n && s[j] >= 'a' && s[j] <= 'z') j++;
            nums[ntop++] = hval[slot_of(key_of(s + i, j - i))];
            i = j;
            continue;
        }
        if (c == '(') ops[otop++] = c;
        else if (c == ')') {
            while (ops[otop - 1] != '(') apply_top();
            otop--;
        } else {
            while (otop > 0 && ops[otop - 1] != '(' && prec_of(ops[otop - 1]) >= prec_of(c)) apply_top();
            ops[otop++] = c;
        }
        i++;
    }
    while (otop > 0) apply_top();
    long long value = nums[ntop - 1];
    int sl = slot_of(key_of(line, (int)(eq - line)));
    hused[sl] = 1;
    hkey[sl] = key_of(line, (int)(eq - line));
    hval[sl] = value;
    return value;
}

static char line[MAXN];

int main(void) {
    int m;
    if (scanf("%d", &m) != 1) return 0;
    for (int q = 0; q < m; q++) {
        scanf("%200004s", line);
        printf("%lld\n", run_line(line));
    }
    return 0;
}
