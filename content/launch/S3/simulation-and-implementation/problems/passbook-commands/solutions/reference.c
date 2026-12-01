#include <stdio.h>
#include <stdlib.h>

/* Whole paise in long long. The input is read at once with fread and the output is
   built in 1 buffer, so 2 * 10^4 lines cost almost nothing. */
static char *in;
static size_t pos;
static char out[1 << 21];
static size_t len;

static void word(char *w) {
    while (in[pos] == ' ' || in[pos] == '\n' || in[pos] == '\r') pos++;
    int k = 0;
    while (in[pos] > ' ') w[k++] = in[pos++];
    w[k] = '\0';
}

static long long number(void) {
    while (in[pos] < '0' || in[pos] > '9') pos++;
    long long v = 0;
    while (in[pos] >= '0' && in[pos] <= '9') v = v * 10 + (in[pos++] - '0');
    return v;
}

/* Appends p paise as rupees: whole part, a dot, 2 digits of paise. */
static void rupees(long long p) {
    len += sprintf(out + len, "%lld.%02lld", p / 100, p % 100);
}

int main(void) {
    size_t cap = 1 << 20, n = 0, got;
    in = malloc(cap + 1);
    while ((got = fread(in + n, 1, cap - n, stdin)) > 0) {
        n += got;
        if (n == cap) {
            cap *= 2;
            in = realloc(in, cap + 1);
        }
    }
    in[n] = '\0';
    int q = (int)number();
    long long bal = 0, fees = 0, earned = 0;
    int done = 0;
    char cmd[16];
    for (int i = 0; i < q; i++) {
        word(cmd);
        if (cmd[0] == 'D') {
            bal += number();
            rupees(bal);
        } else if (cmd[0] == 'W') {
            long long x = number();
            long long fee = done < 3 ? 0 : 1500;
            if (bal >= x + fee) {
                bal -= x + fee;
                done++;
                fees += fee;
                rupees(bal);
            } else {
                len += sprintf(out + len, "REJECTED");
            }
        } else if (cmd[0] == 'I') {
            long long add = bal * number() / 10000;
            bal += add;
            earned += add;
            rupees(add);
        } else {
            rupees(bal);
            out[len++] = ' ';
            rupees(earned);
            out[len++] = ' ';
            rupees(fees);
        }
        out[len++] = '\n';
    }
    fwrite(out, 1, len, stdout);
    free(in);
    return 0;
}
