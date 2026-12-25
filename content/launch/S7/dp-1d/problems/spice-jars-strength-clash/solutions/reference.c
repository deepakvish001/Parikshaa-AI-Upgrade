#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long strongest_blend(int n, const int* s, int d) {
    int top = 0;
    for (int i = 0; i < n; i++)
        if (s[i] > top) top = s[i];
    long long* total = (long long*)calloc(top + 1, sizeof(long long));
    long long* best = (long long*)calloc(top + 1, sizeof(long long));
    for (int i = 0; i < n; i++) total[s[i]] += s[i];
    for (int v = 1; v <= top; v++) {
        long long take = total[v] + (v - d - 1 > 0 ? best[v - d - 1] : 0);
        best[v] = take > best[v - 1] ? take : best[v - 1];
    }
    long long answer = best[top];
    free(total);
    free(best);
    return answer;
}

int main(void) {
    int n, d;
    if (scanf("%d %d", &n, &d) != 2) return 0;
    int* s = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &s[i]);
    printf("%lld\n", strongest_blend(n, s, d));
    free(s);
    return 0;
}
