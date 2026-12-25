#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long step_sum[131080], low[131080];

static void pull(int x) {
    long long right = step_sum[2 * x] + low[2 * x + 1];
    step_sum[x] = step_sum[2 * x] + step_sum[2 * x + 1];
    low[x] = low[2 * x] < right ? low[2 * x] : right;
}

static int falling(const void* a, const void* b) { return *(const int*)b - *(const int*)a; }

/* Change number i is t[i] and x[i] as in the input, x from 1. growers and markets may be changed.
   Write the q + 1 answers to answers. */
void most_boxes(int w, int n, int* growers, int m, int* markets, int q, const int* t, const int* x, long long* answers) {
    int* upto = (int*)calloc(100002, sizeof(int)); /* upto[v]: how many growers have at most v boxes */
    long long* full = (long long*)calloc(n + 2, sizeof(long long));
    int* sorted = (int*)malloc(n * sizeof(int));
    int size = 1;
    while (size < n + 1) size *= 2;
    /* The bound for i is base plus the sum of step_sum over places 0..i. */
    long long base = 0;
    for (int i = 0; i < n; i++) {
        upto[growers[i]]++;
        base += growers[i];
        sorted[i] = growers[i];
    }
    for (int v = 1; v < 100002; v++) upto[v] += upto[v - 1];
    qsort(sorted, n, sizeof(int), falling);
    for (int j = 0; j < m; j++) {
        int c = markets[j];
        if (c / w >= n) {
            full[n]++;
        } else {
            full[c / w]++;
            step_sum[size + c / w + 1] += c % w;
        }
    }
    for (int i = n; i >= 1; i--) {
        full[i] += full[i + 1];
        step_sum[size + i] += full[i] * w - sorted[i - 1];
    }
    for (int y = size; y < 2 * size; y++) low[y] = step_sum[y];
    for (int y = size - 1; y > 0; y--) pull(y);
    answers[0] = base + low[1];
    for (int i = 0; i < q; i++) {
        int at = x[i] - 1, place, more;
        if (t[i] == 1) {
            int v = growers[at]++;
            place = n - upto[v] + 1; /* the last of the equal ones, counted from the largest */
            upto[v]--;
            base++;
            more = -1;
        } else if (t[i] == 2) {
            int v = growers[at]--;
            place = n - upto[v - 1];
            upto[v - 1]++;
            base--;
            more = 1;
        } else if (t[i] == 3) {
            place = markets[at]++ / w + 1;
            more = 1;
        } else {
            place = (markets[at]-- + w - 1) / w;
            more = -1;
        }
        if (place <= n) {
            int y = size + place;
            step_sum[y] += more;
            low[y] += more;
            for (y /= 2; y > 0; y /= 2) pull(y);
        }
        answers[i + 1] = base + low[1];
    }
    free(upto);
    free(full);
    free(sorted);
}

int main(void) {
    int n, m, q, w;
    if (scanf("%d %d %d %d", &n, &m, &q, &w) != 4) return 0;
    int* growers = (int*)malloc(n * sizeof(int));
    int* markets = (int*)malloc(m * sizeof(int));
    int* t = (int*)malloc(q * sizeof(int));
    int* x = (int*)malloc(q * sizeof(int));
    long long* answers = (long long*)malloc((q + 1) * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%d", &growers[i]);
    for (int j = 0; j < m; j++) scanf("%d", &markets[j]);
    for (int i = 0; i < q; i++) scanf("%d %d", &t[i], &x[i]);
    most_boxes(w, n, growers, m, markets, q, t, x, answers);
    for (int i = 0; i <= q; i++) printf("%lld\n", answers[i]);
    free(growers);
    free(markets);
    free(t);
    free(x);
    free(answers);
    return 0;
}
