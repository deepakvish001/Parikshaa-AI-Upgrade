#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* to[i] for i = 1..n. Returns the delivered letters and writes the most forwards. */
int delivered_letters(int n, const int* to, int* most) {
    int* first = (int*)calloc(n + 1, sizeof(int));
    int* next_same = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)calloc(n + 1, sizeof(int));
    int* forwards = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) {
        next_same[i] = first[to[i]];
        first[to[i]] = i;
    }
    int len = 0;
    for (int i = first[0]; i; i = next_same[i]) order[len++] = i;
    *most = 0;
    for (int head = 0; head < len; head++) {
        int office = order[head];
        for (int b = first[office]; b; b = next_same[b]) {
            forwards[b] = forwards[office] + 1;
            if (forwards[b] > *most) *most = forwards[b];
            order[len++] = b;
        }
    }
    free(first);
    free(next_same);
    free(order);
    free(forwards);
    return len;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* to = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &to[i]);
    int most;
    int count = delivered_letters(n, to, &most);
    printf("%d %d\n", count, most);
    return 0;
}
