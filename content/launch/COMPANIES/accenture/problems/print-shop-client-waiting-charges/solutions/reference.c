#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long need;
    int rate, id;
} Job;

static int by_cost(const void* x, const void* y) {
    const Job* a = (const Job*)x;
    const Job* b = (const Job*)y;
    long long left = a->need * b->rate, right = b->need * a->rate;
    if (left != right) return left < right ? -1 : 1;
    return a->id - b->id;
}

/* rate[1..n]; file j belongs to client[j] and takes minutes[j]. Returns the total and fills order[0..n-1]. */
long long press_order(int n, int m, int s, const int* rate, const int* client, const int* minutes, int* order) {
    Job* jobs = (Job*)malloc(n * sizeof(Job));
    for (int i = 0; i < n; i++) {
        jobs[i].need = s;
        jobs[i].rate = rate[i + 1];
        jobs[i].id = i + 1;
    }
    for (int j = 0; j < m; j++) jobs[client[j] - 1].need += minutes[j];
    qsort(jobs, n, sizeof(Job), by_cost);
    long long clock = 0, total = 0;
    for (int i = 0; i < n; i++) {
        order[i] = jobs[i].id;
        clock += jobs[i].need;
        total += jobs[i].rate * clock;
    }
    free(jobs);
    return total;
}

int main(void) {
    int n, m, s;
    if (scanf("%d %d %d", &n, &m, &s) != 3) return 0;
    int* rate = (int*)calloc(n + 1, sizeof(int));
    int* client = (int*)malloc(m * sizeof(int));
    int* minutes = (int*)malloc(m * sizeof(int));
    int* order = (int*)calloc(n, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &rate[i]);
    for (int j = 0; j < m; j++) scanf("%d %d", &client[j], &minutes[j]);
    printf("%lld\n", press_order(n, m, s, rate, client, minutes, order));
    for (int i = 0; i < n; i++) printf(i ? " %d" : "%d", order[i]);
    printf("\n");
    free(rate);
    free(client);
    free(minutes);
    free(order);
    return 0;
}
