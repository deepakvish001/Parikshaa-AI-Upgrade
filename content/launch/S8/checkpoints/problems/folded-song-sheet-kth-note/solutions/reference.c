#include <stdio.h>
#include <stdlib.h>
#include <string.h>

char kth_note(const char* sheet, long long k) {
    const long long cap = 1000000000000000001LL;
    static long long length[100005], befores[100005], counts[100005];
    static int closing[100005], starts[100005];
    int n = strlen(sheet), depth = 0;
    long long total = 0, number = 0;
    for (int i = 0; i < n; i++) {
        char ch = sheet[i];
        if (ch >= '0' && ch <= '9') {
            number = number * 10 + (ch - '0');
        } else if (ch == '(') {
            starts[depth] = i;
            befores[depth] = total;
            counts[depth++] = number;
            total = number = 0;
        } else if (ch == ')') {
            int start = starts[--depth];
            length[start] = total;
            closing[start] = i;
            long long whole = total > cap / counts[depth] ? cap : total * counts[depth];
            total = befores[depth] + whole < cap ? befores[depth] + whole : cap;
        } else if (total < cap) {
            total++;
        }
    }
    number = 0;
    for (int i = 0; i < n; i++) {
        char ch = sheet[i];
        if (ch >= '0' && ch <= '9') {
            number = number * 10 + (ch - '0');
        } else if (ch == '(') {
            long long whole = length[i] > cap / number ? cap : length[i] * number;
            number = 0;
            if (k > whole) {
                k -= whole;
                i = closing[i];
            } else {
                k = (k - 1) % length[i] + 1;
            }
        } else if (ch != ')') {
            if (k == 1) return ch;
            k--;
        }
    }
    return '-';
}

int main(void) {
    static char sheet[100005];
    long long k;
    if (scanf("%lld %100000s", &k, sheet) != 2) return 0;
    printf("%c\n", kth_note(sheet, k));
    return 0;
}
