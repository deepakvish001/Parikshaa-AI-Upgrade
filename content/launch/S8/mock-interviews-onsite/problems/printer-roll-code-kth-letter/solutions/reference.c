#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the k-th printed letter, or '-'. */
char kth_letter(const char* code, long long k) {
    const long long cap = 1000000000000000000LL;
    int n = strlen(code);
    long long* body = (long long*)calloc(n, sizeof(long long));
    long long* before = (long long*)calloc(n, sizeof(long long));
    int* shut = (int*)calloc(n, sizeof(int));
    int* stack = (int*)calloc(n, sizeof(int));
    int top = 0;
    long long cur = 0;
    for (int i = 0; i < n; i++) {
        if (code[i] == '[') {
            before[i] = cur;
            stack[top++] = i;
            cur = 0;
        } else if (code[i] == ']') {
            int start = stack[--top];
            int times = code[start - 1] - '0';
            body[start] = cur;
            shut[start] = i;
            cur = cur > (cap - before[start]) / times ? cap : before[start] + times * cur;
        } else if (code[i] >= 'a' && code[i] <= 'z') {
            if (cur < cap) cur++;
        }
    }
    if (k > cur) return '-';
    int i = 0;
    while (1) {
        char ch = code[i];
        if (ch >= '0' && ch <= '9') {
            long long len = body[i + 1];
            int times = ch - '0';
            if (len > (k - 1) / times) {
                k = (k - 1) % len + 1;
                i += 2;
            } else {
                k -= times * len;
                i = shut[i + 1] + 1;
            }
        } else if (k == 1) {
            return ch;
        } else {
            k--;
            i++;
        }
    }
}

int main(void) {
    static char code[100005];
    long long k;
    if (scanf("%100000s %lld", code, &k) != 2) return 0;
    printf("%c\n", kth_letter(code, k));
    return 0;
}
