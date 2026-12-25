#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Arrays are indexed by bin, 1..n; bin 1 is the top. Returns the sum modulo 1000000007. */
long long code_total(int n, const int* digit, const int* left, const int* right) {
    const long long mod = 1000000007;
    long long total = 0;
    int* todo = (int*)malloc((n + 1) * sizeof(int));
    long long* before = (long long*)calloc(n + 1, sizeof(long long));
    int top = 0;
    todo[top++] = 1;
    while (top > 0) {
        int node = todo[--top];
        long long value = (before[node] * 10 + digit[node]) % mod;
        if (!left[node] && !right[node]) total = (total + value) % mod;
        if (right[node]) {
            before[right[node]] = value;
            todo[top++] = right[node];
        }
        if (left[node]) {
            before[left[node]] = value;
            todo[top++] = left[node];
        }
    }
    free(todo);
    free(before);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* digit = (int*)calloc(n + 1, sizeof(int));
    int* left = (int*)calloc(n + 1, sizeof(int));
    int* right = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &digit[i]);
    for (int i = 1; i <= n; i++) scanf("%d %d", &left[i], &right[i]);
    printf("%lld\n", code_total(n, digit, left, right));
    free(digit);
    free(left);
    free(right);
    return 0;
}
