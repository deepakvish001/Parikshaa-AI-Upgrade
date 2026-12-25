#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Write the box numbers from the front into answer and return 1, or return 0 if there is no answer. */
int swap_gifts(int n, int m, long long k, int* answer) {
    long long M = m;
    if ((k - M) % 2 != 0 || k < M || k > M * (2LL * n - 2 * M - 1)) return 0;
    long long total = (k + M) / 2;
    int cross = n == 2 * m && (total - M) % 2 != 0;
    if (cross) total++;
    char* line = (char*)malloc(n + 1);
    memset(line, '.', n);
    if (total >= M * M) {
        for (int i = 0; i < m; i++) line[i] = '(';
        long long extra = total - M * M;
        for (int i = m - 1; i >= 0; i--) {
            int shift = extra < n - 2 * m ? (int)extra : n - 2 * m;
            extra -= shift;
            line[m + i + shift] = ')';
        }
    } else {
        int dot = (total - M) % 2 != 0;
        total -= dot;
        for (int i = 0; i < 2 * m; i++) line[i == 0 ? 0 : i + dot] = ')';
        long long extra = (M * (2 * M + 1) - total) / 2 - M * (M + 1) / 2;
        for (int i = m; i >= 1; i--) {
            int shift = extra < i - 1 ? (int)extra : i - 1;
            extra -= shift;
            int at = i + shift - 1;
            line[at == 0 ? 0 : at + dot] = '(';
        }
    }
    int* stack = (int*)malloc(n * sizeof(int));
    int top = 0;
    for (int i = 0; i < n; i++) {
        answer[i] = i;
        if (line[i] == '(') {
            stack[top++] = i;
        } else if (line[i] == ')') {
            int j = stack[--top];
            answer[i] = j;
            answer[j] = i;
        }
    }
    if (cross) {
        for (int p = 0; p + 1 < n; p++) {
            if (line[p] == '(' && line[p + 1] == '(') {
                int a = answer[p], b = answer[p + 1];
                answer[p] = b;
                answer[b] = p;
                answer[p + 1] = a;
                answer[a] = p + 1;
                break;
            }
        }
    }
    for (int i = 0; i < n; i++) answer[i]++;
    free(line);
    free(stack);
    return 1;
}

int main(void) {
    static int answer[100005];
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, m;
        long long k;
        if (scanf("%d %d %lld", &n, &m, &k) != 3) return 0;
        if (!swap_gifts(n, m, k, answer)) {
            puts("-1");
            continue;
        }
        for (int i = 0; i < n; i++) printf("%d%c", answer[i], i + 1 < n ? ' ' : '\n');
    }
    return 0;
}
