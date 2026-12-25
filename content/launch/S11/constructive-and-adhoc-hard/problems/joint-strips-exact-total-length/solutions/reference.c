#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns a malloc'd row whose strips add up to S, or NULL if there is none. */
int* joint_strips(int n, long long S) {
    long long missing = (long long)n * (n - 1) / 2 - S;
    long long half = (n - 1) / 2;
    if (missing < 0 || missing > half * (n - 1 - half)) return NULL;
    int* own = (int*)malloc((n + 1) * sizeof(int));
    int* after = (int*)calloc(n + 1, sizeof(int));
    int* first = (int*)malloc(n * sizeof(int));
    int* last = (int*)malloc(n * sizeof(int));
    int* row = (int*)malloc(n * sizeof(int));
    for (int h = 0; h <= n; h++) own[h] = 1;
    own[n] = 0;
    for (int w = 1; missing > 0; w++) {
        int d = missing < n - 2 * w ? (int)missing : n - 2 * w;
        own[w + d] = 0;
        own[w] = 2;
        missing -= d;
    }
    int top = 0;
    for (int h = n; h >= 1; h--) {
        if (own[h] == 0) {
            first[top] = h;
            last[top++] = h;
        } else if (own[h] == 1) {
            after[last[top - 1]] = h;
            last[top - 1] = h;
        } else {
            top--;
            after[last[top - 1]] = h;
            after[h] = first[top];
            last[top - 1] = last[top];
        }
    }
    int at = 0;
    for (int h = first[0]; h != 0; h = after[h]) row[at++] = h;
    free(own);
    free(after);
    free(first);
    free(last);
    return row;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        long long S;
        if (scanf("%d %lld", &n, &S) != 2) return 0;
        int* row = joint_strips(n, S);
        if (row == NULL) {
            puts("-1");
            continue;
        }
        for (int i = 0; i < n; i++) printf("%s%d", i ? " " : "", row[i]);
        putchar('\n');
        free(row);
    }
    return 0;
}
