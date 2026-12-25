#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* left[i] and right[i] are the children of record i, 0 for none. Writes the new values into result[1..n]. */
void greater_sum(int n, const int* key, const int* left, const int* right, long long* result) {
    int* waiting = (int*)malloc((n + 1) * sizeof(int));
    int top = 0, node = 1;
    long long total = 0;
    while (top > 0 || node != 0) {
        while (node != 0) {
            waiting[top++] = node;
            node = right[node];
        }
        node = waiting[--top];
        total += key[node];
        result[node] = total;
        node = left[node];
    }
    free(waiting);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* key = (int*)calloc(n + 1, sizeof(int));
    int* left = (int*)calloc(n + 1, sizeof(int));
    int* right = (int*)calloc(n + 1, sizeof(int));
    long long* result = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 1; i <= n; i++) scanf("%d", &key[i]);
    for (int i = 1; i <= n; i++) scanf("%d %d", &left[i], &right[i]);
    greater_sum(n, key, left, right, result);
    for (int i = 1; i <= n; i++) printf(i < n ? "%lld " : "%lld\n", result[i]);
    return 0;
}
