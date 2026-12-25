#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* res gets the 2n products by place of a and b, before any carry; spare is free room. */
static void karatsuba(const long long* a, const long long* b, int n, long long* res, long long* spare) {
    if (n <= 32) {
        for (int i = 0; i < 2 * n; i++) res[i] = 0;
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++) res[i + j] += a[i] * b[j];
        return;
    }
    int h = n / 2, m = n - h;
    karatsuba(a, b, h, res, spare);
    karatsuba(a + h, b + h, m, res + 2 * h, spare);
    long long* sa = spare;
    long long* sb = spare + m;
    long long* mid = spare + 2 * m;
    for (int i = 0; i < m; i++) {
        sa[i] = a[h + i] + (i < h ? a[i] : 0);
        sb[i] = b[h + i] + (i < h ? b[i] : 0);
    }
    karatsuba(sa, sb, m, mid, spare + 4 * m);
    for (int i = 0; i < 2 * h; i++) mid[i] -= res[i];
    for (int i = 0; i < 2 * m; i++) mid[i] -= res[2 * h + i];
    for (int i = 0; i < 2 * m; i++) res[h + i] += mid[i];
}

static void to_limbs(const char* s, long long* out, int n) {
    int length = (int)strlen(s), place = 1;
    for (int i = 0; i < n; i++) out[i] = 0;
    for (int i = 0; i < length; i++) {
        if (i % 4 == 0) place = 1;
        out[i / 4] += (s[length - 1 - i] - '0') * place;
        place *= 10;
    }
}

/* a and b are strings of digits; returns their product in a new string. */
char* multiply(const char* a, const char* b) {
    int longest = (int)(strlen(a) > strlen(b) ? strlen(a) : strlen(b));
    int n = (longest + 3) / 4;
    long long* x = (long long*)malloc(n * sizeof(long long));
    long long* y = (long long*)malloc(n * sizeof(long long));
    long long* res = (long long*)malloc(2 * n * sizeof(long long));
    long long* spare = (long long*)malloc((8 * n + 2000) * sizeof(long long));
    to_limbs(a, x, n);
    to_limbs(b, y, n);
    karatsuba(x, y, n, res, spare);
    char* out = (char*)malloc(8 * n + 1);
    int length = 0;
    long long carry = 0;
    for (int i = 0; i < 2 * n; i++) {
        long long value = res[i] + carry;
        carry = value / 10000;
        value %= 10000;
        for (int d = 0; d < 4; d++) {
            out[length++] = (char)('0' + value % 10);
            value /= 10;
        }
    }
    while (length > 1 && out[length - 1] == '0') length--;
    out[length] = '\0';
    for (int i = 0, j = length - 1; i < j; i++, j--) {
        char keep = out[i];
        out[i] = out[j];
        out[j] = keep;
    }
    free(x);
    free(y);
    free(res);
    free(spare);
    return out;
}

int main(void) {
    static char a[400005], b[400005];
    if (scanf("%400000s %400000s", a, b) != 2) return 0;
    char* answer = multiply(a, b);
    puts(answer);
    free(answer);
    return 0;
}
