#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int push_left(int* path, int size, const int* left, int u) {
    while (u) {
        path[size++] = u;
        u = left[u];
    }
    return size;
}

/* Trees of n and m nodes; index 0 is unused and node 1 is the root. Write all n + m keys to out[] in order. */
void merged_scores(const int* key1, const int* left1, const int* right1, int n,
                   const int* key2, const int* left2, const int* right2, int m, int* out) {
    int* one = (int*)malloc((n + 1) * sizeof(int));
    int* two = (int*)malloc((m + 1) * sizeof(int));
    int s = push_left(one, 0, left1, n > 0 ? 1 : 0);
    int t = push_left(two, 0, left2, m > 0 ? 1 : 0);
    int at = 0;
    while (s > 0 || t > 0) {
        if (s > 0 && (t == 0 || key1[one[s - 1]] <= key2[two[t - 1]])) {
            int u = one[--s];
            out[at++] = key1[u];
            s = push_left(one, s, left1, right1[u]);
        } else {
            int u = two[--t];
            out[at++] = key2[u];
            t = push_left(two, t, left2, right2[u]);
        }
    }
    free(one);
    free(two);
}

static void build(const int* key, int n, int* left, int* right) {
    int* path = (int*)malloc((n + 1) * sizeof(int));
    int size = 0;
    for (int i = 1; i <= n; i++) {
        if (size > 0) {
            if (key[i] < key[path[size - 1]]) {
                left[path[size - 1]] = i;
            } else {
                int above = path[--size];
                while (size > 0 && key[path[size - 1]] < key[i]) above = path[--size];
                right[above] = i;
            }
        }
        path[size++] = i;
    }
    free(path);
}

int main(void) {
    int n, m;
    if (scanf("%d", &n) != 1) return 0;
    int* key1 = (int*)calloc(n + 1, sizeof(int));
    int* left1 = (int*)calloc(n + 1, sizeof(int));
    int* right1 = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) {
        if (scanf("%d", &key1[i]) != 1) return 0;
    }
    if (scanf("%d", &m) != 1) return 0;
    int* key2 = (int*)calloc(m + 1, sizeof(int));
    int* left2 = (int*)calloc(m + 1, sizeof(int));
    int* right2 = (int*)calloc(m + 1, sizeof(int));
    for (int i = 1; i <= m; i++) {
        if (scanf("%d", &key2[i]) != 1) return 0;
    }
    build(key1, n, left1, right1);
    build(key2, m, left2, right2);
    int* out = (int*)malloc((n + m) * sizeof(int));
    merged_scores(key1, left1, right1, n, key2, left2, right2, m, out);
    for (int i = 0; i < n + m; i++) printf(i ? " %d" : "%d", out[i]);
    printf("\n");
    free(key1); free(left1); free(right1);
    free(key2); free(left2); free(right2);
    free(out);
    return 0;
}
