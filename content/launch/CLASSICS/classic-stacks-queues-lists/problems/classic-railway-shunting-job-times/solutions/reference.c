#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* kinds[i] is 1 for a start line. Writes the own time of each job 0..n-1 into total (already all 0). */
void self_times(int m, const int* ids, const int* kinds, const int* times, long long* total) {
    int* running = (int*)malloc(sizeof(int) * (m + 1));
    int size = 0;
    long long last = 0;
    for (int i = 0; i < m; i++) {
        long long t = times[i];
        if (kinds[i]) {
            if (size > 0) total[running[size - 1]] += t - last;
            running[size++] = ids[i];
            last = t;
        } else {
            total[running[--size]] += t + 1 - last;
            last = t + 1;
        }
    }
    free(running);
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* ids = (int*)malloc(sizeof(int) * m);
    int* kinds = (int*)malloc(sizeof(int) * m);
    int* times = (int*)malloc(sizeof(int) * m);
    for (int i = 0; i < m; i++) {
        char word[8];
        if (scanf("%d %7s %d", &ids[i], word, &times[i]) != 3) return 0;
        kinds[i] = word[0] == 's';
    }
    long long* total = (long long*)calloc(n, sizeof(long long));
    self_times(m, ids, kinds, times, total);
    for (int i = 0; i < n; i++) printf("%lld%c", total[i], i + 1 < n ? ' ' : '\n');
    return 0;
}
