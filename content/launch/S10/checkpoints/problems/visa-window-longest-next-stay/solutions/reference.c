#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Past visit i covers days first[i]..last[i]. Writes one answer into answers for every day in starts. */
void longest_stays(int n, const int* first, const int* last, int w, int l, int q, const int* starts, int* answers) {
    int* pre = (int*)calloc(n + 1, sizeof(int));
    for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + last[i] - first[i] + 1;
    int total = pre[n];
    for (int k = 0; k < q; k++) {
        int s = starts[k];
        int lo = 0, hi = l;
        while (lo < hi) {
            int mid = lo + (hi - lo + 1) / 2;
            int edge = s - w + mid;
            int left = 0, right = n;
            while (left < right) {
                int m = left + (right - left) / 2;
                if (first[m] < edge) left = m + 1;
                else right = m;
            }
            int i = left, before = 0;
            if (i > 0) {
                int end = last[i - 1] < edge - 1 ? last[i - 1] : edge - 1;
                before = pre[i - 1] + end - first[i - 1] + 1;
            }
            if (total - before + mid <= l) lo = mid;
            else hi = mid - 1;
        }
        answers[k] = lo;
    }
    free(pre);
}

int main(void) {
    int n, q, w, l;
    if (scanf("%d %d %d %d", &n, &q, &w, &l) != 4) return 0;
    int* first = (int*)malloc(n * sizeof(int));
    int* last = (int*)malloc(n * sizeof(int));
    int* starts = (int*)malloc(q * sizeof(int));
    int* answers = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &first[i], &last[i]);
    for (int i = 0; i < q; i++) scanf("%d", &starts[i]);
    longest_stays(n, first, last, w, l, q, starts, answers);
    for (int i = 0; i < q; i++) printf("%d%c", answers[i], i + 1 < q ? ' ' : '\n');
    free(first);
    free(last);
    free(starts);
    free(answers);
    return 0;
}
