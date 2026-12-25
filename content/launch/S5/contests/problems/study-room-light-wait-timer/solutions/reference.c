#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_start(const void* a, const void* b) { return ((const int*)a)[0] < ((const int*)b)[0] ? -1 : ((const int*)a)[0] > ((const int*)b)[0]; }
static int by_size(const void* a, const void* b) { return *(const int*)b < *(const int*)a ? -1 : *(const int*)b > *(const int*)a; }

/* visit i is from minute s[i] to e[i]. Return the smallest k. */
int smallest_wait(int n, int m, const int* s, const int* e) {
    int (*visits)[2] = malloc(n * sizeof *visits);
    for (int i = 0; i < n; i++) {
        visits[i][0] = s[i];
        visits[i][1] = e[i];
    }
    qsort(visits, n, sizeof *visits, by_start);
    int* gaps = (int*)malloc(n * sizeof(int));
    int count = 0;
    int end = visits[0][1];
    for (int i = 1; i < n; i++) {
        if (visits[i][0] > end) gaps[count++] = visits[i][0] - end;
        if (visits[i][1] > end) end = visits[i][1];
    }
    qsort(gaps, count, sizeof(int), by_size);
    int answer = count >= m ? gaps[m - 1] : 0;
    free(visits);
    free(gaps);
    return answer;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* s = (int*)malloc(n * sizeof(int));
    int* e = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &s[i], &e[i]);
    printf("%d\n", smallest_wait(n, m, s, e));
    free(s);
    free(e);
    return 0;
}
