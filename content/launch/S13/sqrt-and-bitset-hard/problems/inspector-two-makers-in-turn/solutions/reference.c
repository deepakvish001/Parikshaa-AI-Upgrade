#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int first_from(const int* list, int size, int x) {
    int lo = 0, hi = size;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (list[mid] < x) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

static int by_value(const void* p, const void* q) {
    long long x = *(const long long*)p, y = *(const long long*)q;
    return (x > y) - (x < y);
}

/* maker[i] is the company of signal i + 1; a ride is {l, r, a, b}. Write the answers in order. */
void signals_checked(int n, const int* maker, int q, int (*rides)[4], int* answers) {
    int* from = (int*)calloc(n + 2, sizeof(int));
    int* filled = (int*)calloc(n + 2, sizeof(int));
    int* where = (int*)malloc((n + 1) * sizeof(int));
    int* spot = (int*)malloc((n + 1) * sizeof(int));
    int* gaps = (int*)malloc((n + 1) * sizeof(int));
    long long* order = (long long*)malloc(q * sizeof(long long));
    for (int i = 0; i < n; i++) from[maker[i] + 1]++;
    for (int x = 1; x <= n + 1; x++) from[x] += from[x - 1];
    for (int i = 0; i < n; i++) where[from[maker[i]] + filled[maker[i]]++] = i + 1;
    for (int x = 0; x < q; x++) {
        int a = rides[x][2], b = rides[x][3];
        if (filled[a] > filled[b] || (filled[a] == filled[b] && a > b)) {
            int t = a;
            a = b;
            b = t;
        }
        order[x] = ((long long)a * (n + 1) + b) * q + x;
    }
    qsort(order, q, sizeof(long long), by_value);
    long long done = -1;
    for (int x = 0; x < q; x++) {
        int number = (int)(order[x] % q);
        long long pair = order[x] / q;
        int few = (int)(pair / (n + 1)), many = (int)(pair % (n + 1));
        const int* small = where + from[few];
        const int* large = where + from[many];
        int ns = filled[few], nl = filled[many];
        if (pair != done) {
            done = pair;
            int full = 0, before = 0;
            for (int t = 0; t < ns; t++) {
                int here = first_from(large, nl, small[t]);
                if (here != before) {
                    full++;
                    before = here;
                }
                spot[t] = here;
                gaps[t] = full;
            }
        }
        int l = rides[number][0], r = rides[number][1], a = rides[number][2];
        int left = first_from(large, nl, l), right = first_from(large, nl, r + 1);
        int i = first_from(small, ns, l), j = first_from(small, ns, r + 1) - 1;
        if (i > j) {
            answers[number] = a == many && left < right;
            continue;
        }
        int starts = left < spot[i];
        int runs = 1 + 2 * (gaps[j] - gaps[i]) + starts + (spot[j] < right);
        int first = starts ? many : few;
        answers[number] = first == a ? runs : runs - 1;
    }
    free(from); free(filled); free(where); free(spot); free(gaps); free(order);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* maker = (int*)malloc(n * sizeof(int));
    int (*rides)[4] = malloc(q * sizeof(*rides));
    int* answers = (int*)calloc(q, sizeof(int));
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &maker[i]) != 1) return 0;
    }
    for (int x = 0; x < q; x++) {
        if (scanf("%d %d %d %d", &rides[x][0], &rides[x][1], &rides[x][2], &rides[x][3]) != 4) return 0;
    }
    signals_checked(n, maker, q, rides, answers);
    for (int x = 0; x < q; x++) printf("%d\n", answers[x]);
    free(maker); free(rides); free(answers);
    return 0;
}
