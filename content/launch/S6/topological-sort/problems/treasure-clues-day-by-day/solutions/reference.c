#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* rule i says: clue v[i] needs clue u[i]. Write the day sizes into days[] and return how many days. */
int clues_per_day(int n, int m, const int* u, const int* v, int* days) {
    int* head = (int*)calloc(n + 1, sizeof(int));
    int* link = (int*)calloc(m + 1, sizeof(int));
    int* waiting = (int*)calloc(n + 1, sizeof(int));
    int* queue = (int*)malloc((n + 1) * sizeof(int));
    int front = 0, back = 0, total = 0;
    for (int i = 0; i < m; i++) {
        link[i + 1] = head[u[i]];
        head[u[i]] = i + 1;
        waiting[v[i]]++;
    }
    for (int c = 1; c <= n; c++)
        if (waiting[c] == 0) queue[back++] = c;
    while (front < back) {
        int stop = back;
        days[total++] = stop - front;
        while (front < stop) {
            int c = queue[front++];
            for (int e = head[c]; e; e = link[e])
                if (--waiting[v[e - 1]] == 0) queue[back++] = v[e - 1];
        }
    }
    free(head); free(link); free(waiting); free(queue);
    return total;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* u = (int*)malloc((m + 1) * sizeof(int));
    int* v = (int*)malloc((m + 1) * sizeof(int));
    int* days = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &u[i], &v[i]);
    int total = clues_per_day(n, m, u, v, days);
    printf("%d\n", total);
    for (int i = 0; i < total; i++) printf("%d ", days[i]);
    printf("\n");
    return 0;
}
