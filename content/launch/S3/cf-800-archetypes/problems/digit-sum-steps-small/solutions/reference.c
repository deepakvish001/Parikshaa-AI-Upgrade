#include <stdio.h>

/* Greedy from the biggest digit; the digits are collected biggest first and printed
   smallest first. 9 + 8 + ... + 1 = 45 is the most that different digits can give. */
int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    static char out[200000];
    int pos = 0;
    while (t--) {
        int s;
        if (scanf("%d", &s) != 1) return 0;
        if (s > 45) {
            pos += sprintf(out + pos, "-1\n");
            continue;
        }
        char digits[10];
        int cnt = 0, rem = s, d = 9;
        while (rem > 0) {
            int take = d < rem ? d : rem;
            digits[cnt++] = (char)('0' + take);
            rem -= take;
            d--;
        }
        for (int j = cnt - 1; j >= 0; j--) out[pos++] = digits[j];
        out[pos++] = '\n';
    }
    fwrite(out, 1, pos, stdout);
    return 0;
}
