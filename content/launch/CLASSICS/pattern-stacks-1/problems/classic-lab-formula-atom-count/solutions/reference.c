#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define NAMES (26 * 27 * 27)

/* total[code] gets the atoms of one element; code = first * 729 + second * 27 + third, where first is 0..25
   for the capital and the small letters are 1..26 (0 if missing). Codes are in alphabetical order. */
void atom_counts(const char* formula, long long* total) {
    int length = strlen(formula);
    long long* outer = (long long*)malloc((length + 1) * sizeof(long long));
    int top = 0;
    outer[0] = 1;
    long long pending = 1;
    int i = length - 1;
    while (i >= 0) {
        int j = i;
        char c = formula[i];
        if (c >= '0' && c <= '9') {
            while (j > 0 && formula[j - 1] >= '0' && formula[j - 1] <= '9') j--;
            pending = 0;
            for (int at = j; at <= i; at++) pending = pending * 10 + (formula[at] - '0');
        } else if (c == ')') {
            outer[top + 1] = outer[top] * pending;
            top++;
            pending = 1;
        } else if (c == '(') {
            top--;
            pending = 1;
        } else {
            while (formula[j] >= 'a' && formula[j] <= 'z') j--;
            int second = j + 1 <= i ? formula[j + 1] - 'a' + 1 : 0;
            int third = j + 2 <= i ? formula[j + 2] - 'a' + 1 : 0;
            total[(formula[j] - 'A') * 729 + second * 27 + third] += outer[top] * pending;
            pending = 1;
        }
        i = j - 1;
    }
    free(outer);
}

int main(void) {
    static char formula[100005];
    static long long total[NAMES];
    if (scanf("%100004s", formula) != 1) return 0;
    atom_counts(formula, total);
    for (int code = 0; code < NAMES; code++) {
        if (total[code] == 0) continue;
        putchar('A' + code / 729);
        if (code / 27 % 27) putchar('a' + code / 27 % 27 - 1);
        if (code % 27) putchar('a' + code % 27 - 1);
        printf(" %lld\n", total[code]);
    }
    return 0;
}
