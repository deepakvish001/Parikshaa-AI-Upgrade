#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long bill_total(const char* slip) {
    int n = (int)strlen(slip);
    long long* sums = (long long*)malloc(sizeof(long long) * (n + 1));
    long long* cheaps = (long long*)malloc(sizeof(long long) * (n + 1));
    long long* ks = (long long*)malloc(sizeof(long long) * (n + 1));
    int* counts = (int*)malloc(sizeof(int) * (n + 1));
    int top = 0, parts = 0;
    const long long big = 9000000000000000000LL;
    long long total = 0, cheap = big, k = 1, number = 0;
    for (int i = 0; i <= n; i++) {
        char ch = i < n ? slip[i] : '+';
        if (ch >= '0' && ch <= '9') {
            number = number * 10 + (ch - '0');
        } else if (ch == '*') {
            k = number;
            number = 0;
        } else if (ch == '(') {
            sums[top] = total;
            counts[top] = parts;
            cheaps[top] = cheap;
            ks[top++] = k;
            total = 0;
            parts = 0;
            cheap = big;
            k = 1;
        } else {
            if (number > 0) {
                long long part = k * number;
                total += part;
                if (part < cheap) cheap = part;
                parts++;
                k = 1;
                number = 0;
            }
            if (ch == ')') {
                long long price = parts >= 3 ? total - cheap : total;
                top--;
                long long part = ks[top] * price;
                total = sums[top] + part;
                cheap = part < cheaps[top] ? part : cheaps[top];
                parts = counts[top] + 1;
                k = 1;
            }
        }
    }
    free(sums);
    free(cheaps);
    free(ks);
    free(counts);
    return total;
}

int main(void) {
    static char slip[200005];
    if (scanf("%200000s", slip) != 1) return 0;
    printf("%lld\n", bill_total(slip));
    return 0;
}
