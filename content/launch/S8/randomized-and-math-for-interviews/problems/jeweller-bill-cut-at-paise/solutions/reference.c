#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Write weight * rate, cut to two decimals, into out. */
void bill_amount(const char* weight, const char* rate, char* out) {
    static char a[1100], b[1100], text[2300];
    static int cell[2300];
    int decimals = 0, na = 0, nb = 0, seen = 0;
    for (int i = 0; weight[i]; i++) {
        if (weight[i] == '.') seen = 1;
        else {
            a[na++] = weight[i];
            decimals += seen;
        }
    }
    seen = 0;
    for (int i = 0; rate[i]; i++) {
        if (rate[i] == '.') seen = 1;
        else {
            b[nb++] = rate[i];
            decimals += seen;
        }
    }
    for (int i = 0; i < na; i++)
        for (int j = 0; j < nb; j++) cell[i + j + 1] += (a[i] - '0') * (b[j] - '0');
    int len = na + nb;
    for (int place = len - 1; place > 0; place--) {
        cell[place - 1] += cell[place] / 10;
        cell[place] %= 10;
    }
    for (int i = 0; i < len; i++) text[i] = (char)('0' + cell[i]);
    if (decimals < 2) {
        for (int i = decimals; i < 2; i++) text[len++] = '0';
    } else {
        len -= decimals - 2;
        if (len < 0) len = 0;
    }
    int lead = 0;
    while (lead < len && text[lead] == '0') lead++;
    int digits = len - lead;
    int width = digits < 3 ? 3 : digits;
    int at = 0;
    for (int i = 0; i < width; i++) {
        if (i == width - 2) out[at++] = '.';
        int from = i - (width - digits);
        out[at++] = from < 0 ? '0' : text[lead + from];
    }
    out[at] = 0;
}

int main(void) {
    static char weight[1100], rate[1100], out[2400];
    if (scanf("%1050s %1050s", weight, rate) != 2) return 0;
    bill_amount(weight, rate, out);
    printf("%s\n", out);
    return 0;
}
