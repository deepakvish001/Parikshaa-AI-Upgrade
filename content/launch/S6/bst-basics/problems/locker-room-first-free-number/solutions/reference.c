#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes one locker number for every lucky number into out. */
void free_lockers(int n, const int* val, const int* left, const int* right, int q, const int* asks, int* out) {
    int* a = (int*)malloc(n * sizeof(int));
    int* stack = (int*)malloc(n * sizeof(int));
    int* after = (int*)malloc(n * sizeof(int));
    int top = 0, node = 1, size = 0;
    while (top > 0 || node) {
        while (node) {
            stack[top++] = node;
            node = left[node];
        }
        node = stack[--top];
        a[size++] = val[node];
        node = right[node];
    }
    for (int i = n - 1; i >= 0; i--) {
        int joined = i + 1 < n && a[i + 1] == a[i] + 1;
        after[i] = joined ? after[i + 1] : a[i] + 1;
    }
    for (int k = 0; k < q; k++) {
        int lo = 0, hi = n;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (a[mid] < asks[k]) lo = mid + 1;
            else hi = mid;
        }
        out[k] = lo < n && a[lo] == asks[k] ? after[lo] : asks[k];
    }
    free(a);
    free(stack);
    free(after);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* val = (int*)calloc(n + 1, sizeof(int));
    int* left = (int*)calloc(n + 1, sizeof(int));
    int* right = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d %d %d", &val[i], &left[i], &right[i]);
    int q;
    if (scanf("%d", &q) != 1) return 0;
    int* asks = (int*)malloc(q * sizeof(int));
    int* out = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < q; i++) scanf("%d", &asks[i]);
    free_lockers(n, val, left, right, q, asks, out);
    for (int i = 0; i < q; i++) printf("%d ", out[i]);
    printf("\n");
    return 0;
}
