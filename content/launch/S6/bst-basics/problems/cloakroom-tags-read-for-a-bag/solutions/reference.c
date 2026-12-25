#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns 1 if x is there, else 0, and writes the number of tags read. */
int find_token(int n, const int* val, const int* left, const int* right, int x, int* looked) {
    int node = 1;
    *looked = 0;
    while (node != 0) {
        (*looked)++;
        if (val[node] == x) return 1;
        node = x < val[node] ? left[node] : right[node];
    }
    return 0;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* val = (int*)calloc(n + 1, sizeof(int));
    int* left = (int*)calloc(n + 1, sizeof(int));
    int* right = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d %d %d", &val[i], &left[i], &right[i]);
    int x, looked;
    if (scanf("%d", &x) != 1) return 0;
    int found = find_token(n, val, left, right, x, &looked);
    printf("%d %d\n", found, looked);
    return 0;
}
