#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* money[i] belongs to shop i+1. Writes n counts into answer. */
void stops_from_each(int n, const long long* money, int* answer) {
    long long* total = (long long*)calloc(2 * n + 1, sizeof(long long));
    int* st = (int*)malloc((2 * n + 1) * sizeof(int));
    int top = 0;
    for (int i = 0; i < 2 * n; i++) total[i + 1] = total[i] + money[i % n];
    for (int i = 2 * n; i >= 0; i--) {
        while (top > 0 && total[st[top - 1]] >= total[i]) top--;
        if (i < n) {
            int got = top > 0 ? st[top - 1] - i - 1 : n;
            answer[i] = got < n ? got : n;
        }
        st[top++] = i;
    }
    free(total);
    free(st);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* money = (long long*)malloc(n * sizeof(long long));
    int* answer = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%lld", &money[i]);
    stops_from_each(n, money, answer);
    for (int i = 0; i < n; i++) printf("%d ", answer[i]);
    printf("\n");
    free(money);
    free(answer);
    return 0;
}
