#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a and p belong to flights 1..n; operation k is ops[4k .. 4k+3]. Write the answers of kind 2 and return how many. */
int runway_free(int n, const int* a, const int* p, int q, const int* ops, long long* answers) {
    int size = 1;
    while (size < n) size *= 2;
    long long* total = (long long*)calloc(2 * size, sizeof(long long));
    long long* done = (long long*)calloc(2 * size, sizeof(long long));
    for (int i = 0; i < n; i++) total[size + i] = p[i], done[size + i] = (long long)a[i] + p[i];
    for (int node = size - 1; node > 0; node--) {
        long long first = done[2 * node] + total[2 * node + 1];
        total[node] = total[2 * node] + total[2 * node + 1];
        done[node] = first > done[2 * node + 1] ? first : done[2 * node + 1];
    }
    int count = 0;
    for (int k = 0; k < q; k++) {
        const int* op = ops + 4 * k;
        if (op[0] == 1) {
            int node = size + op[1] - 1;
            total[node] = op[3];
            done[node] = (long long)op[2] + op[3];
            for (node /= 2; node > 0; node /= 2) {
                long long first = done[2 * node] + total[2 * node + 1];
                total[node] = total[2 * node] + total[2 * node + 1];
                done[node] = first > done[2 * node + 1] ? first : done[2 * node + 1];
            }
        } else {
            int front[64], back[64], f = 0, b = 0;
            for (int low = op[1] - 1 + size, high = op[2] + size; low < high; low /= 2, high /= 2) {
                if (low & 1) front[f++] = low++;
                if (high & 1) back[b++] = --high;
            }
            while (b > 0) front[f++] = back[--b];
            long long free_at = op[3];
            for (int j = 0; j < f; j++) {
                free_at += total[front[j]];
                if (done[front[j]] > free_at) free_at = done[front[j]];
            }
            answers[count++] = free_at;
        }
    }
    free(total);
    free(done);
    return count;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    int* p = (int*)malloc(n * sizeof(int));
    int* ops = (int*)malloc(4 * q * sizeof(int));
    long long* answers = (long long*)malloc(q * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%d %d", &a[i], &p[i]);
    for (int k = 0; k < 4 * q; k++) scanf("%d", &ops[k]);
    int count = runway_free(n, a, p, q, ops, answers);
    for (int k = 0; k < count; k++) printf("%lld\n", answers[k]);
    return 0;
}
