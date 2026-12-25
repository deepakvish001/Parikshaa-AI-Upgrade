#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Question i is a[i], b[i]. Write the second and the student into second[i] and student[i]; second[i] = -1 for never. */
void first_meeting(int n, const int* nxt, int q, const int* a, const int* b, int* second, int* student) {
    static int up[17][100001];
    for (int v = 0; v <= n; v++) up[0][v] = nxt[v];
    for (int j = 1; j < 17; j++)
        for (int v = 0; v <= n; v++) up[j][v] = up[j - 1][up[j - 1][v]];
    for (int i = 0; i < q; i++) {
        int x = a[i], y = b[i], passed = 0;
        second[i] = -1;
        if (x == y) {
            second[i] = 0;
            student[i] = x;
            continue;
        }
        for (int j = 16; j >= 0; j--) {
            if (up[j][x] != up[j][y]) {
                x = up[j][x];
                y = up[j][y];
                passed += 1 << j;
            }
        }
        if (nxt[x] == nxt[y]) {
            second[i] = passed + 1;
            student[i] = nxt[x];
        }
    }
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* nxt = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &nxt[i]);
    int* a = (int*)malloc(q * sizeof(int));
    int* b = (int*)malloc(q * sizeof(int));
    int* second = (int*)malloc(q * sizeof(int));
    int* student = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < q; i++) scanf("%d %d", &a[i], &b[i]);
    first_meeting(n, nxt, q, a, b, second, student);
    for (int i = 0; i < q; i++) {
        if (second[i] < 0) printf("-1\n");
        else printf("%d %d\n", second[i], student[i]);
    }
    free(nxt);
    free(a);
    free(b);
    free(second);
    free(student);
    return 0;
}
