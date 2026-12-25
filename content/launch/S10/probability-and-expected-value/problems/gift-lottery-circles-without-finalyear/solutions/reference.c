#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define M 998244353LL

/* to[i] and the students are numbered from 1; to[0] is unused. */
int free_circles(int n, const int* to, const char* s) {
    char* taken = (char*)calloc(n + 1, 1);
    char* done = (char*)calloc(n + 1, 1);
    for (int i = 1; i <= n; i++) taken[to[i]] = 1;
    int chains = 0, clean = 0, closed = 0;
    for (int start = 1; start <= n; start++) {
        if (taken[start]) continue;
        int mark = 0;
        for (int at = start; at; at = to[at]) {
            done[at] = 1;
            mark = mark || s[at - 1] == '1';
        }
        chains++;
        clean += !mark;
    }
    for (int start = 1; start <= n; start++) {
        if (done[start]) continue;
        int mark = 0;
        for (int at = start; !done[at]; at = to[at]) {
            done[at] = 1;
            mark = mark || s[at - 1] == '1';
        }
        closed += !mark;
    }
    long long* inv = (long long*)malloc((n + 1) * sizeof(long long));
    inv[1] = 1;
    for (int i = 2; i <= n; i++) inv[i] = (M - M / i) * inv[M % i] % M;
    long long answer = closed;
    for (int i = chains - clean + 1; i <= chains; i++) answer = (answer + inv[i]) % M;
    free(taken);
    free(done);
    free(inv);
    return (int)answer;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* to = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &to[i]);
    char* s = (char*)malloc(n + 2);
    scanf("%s", s);
    printf("%d\n", free_circles(n, to, s));
    return 0;
}
