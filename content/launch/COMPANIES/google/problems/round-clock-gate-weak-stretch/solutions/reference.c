#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}

/* shift i is (s[i], e[i]). Writes the first minute and the length. */
void weak_stretch(int m, int k, int n, const int* s, const int* e, int* out_start, int* out_length) {
    long long* events = (long long*)malloc((4 * n + 1) * sizeof(long long));
    int size = 0;
    events[size++] = (long long)m * 4 + 1;
    for (int i = 0; i < n; i++) {
        events[size++] = (long long)s[i] * 4 + 2;
        if (s[i] < e[i]) {
            events[size++] = (long long)e[i] * 4;
        } else {
            events[size++] = (long long)m * 4;
            events[size++] = 2;
            events[size++] = (long long)e[i] * 4;
        }
    }
    qsort(events, size, sizeof(long long), by_value);
    int* from = (int*)malloc((size + 1) * sizeof(int));
    int* to = (int*)malloc((size + 1) * sizeof(int));
    int count = 0, guards = 0, prev = 0;
    for (int i = 0; i < size; i++) {
        int at = (int)(events[i] / 4);
        if (at > prev && guards < k) {
            if (count > 0 && to[count - 1] == prev) {
                to[count - 1] = at;
            } else {
                from[count] = prev;
                to[count] = at;
                count++;
            }
        }
        prev = at;
        guards += (int)(events[i] % 4) - 1;
    }
    *out_start = -1;
    *out_length = 0;
    int joined = count > 1 && from[0] == 0 && to[count - 1] == m;
    for (int i = joined ? 1 : 0; i < count; i++) {
        int len = to[i] - from[i];
        if (joined && i == count - 1) len += to[0];
        if (len > *out_length) {
            *out_length = len;
            *out_start = from[i];
        }
    }
    free(events);
    free(from);
    free(to);
}

int main(void) {
    int m, k, n;
    if (scanf("%d %d %d", &m, &k, &n) != 3) return 0;
    int* s = (int*)malloc((n + 1) * sizeof(int));
    int* e = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &s[i], &e[i]);
    int start, length;
    weak_stretch(m, k, n, s, e, &start, &length);
    printf("%d %d\n", start, length);
    free(s);
    free(e);
    return 0;
}
