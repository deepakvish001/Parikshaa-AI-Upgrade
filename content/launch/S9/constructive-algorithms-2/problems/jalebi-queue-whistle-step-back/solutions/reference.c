#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* queue lists the tokens from front to back. Writes one group string per whistle into plan, returns their number. */
int whistle_plan(int n, const int* queue, char** plan) {
    int* place = (int*)calloc(n + 1, sizeof(int));
    int* block = (int*)calloc(n + 1, sizeof(int));
    for (int i = 0; i < n; i++) place[queue[i]] = i;
    for (int v = 2; v <= n; v++) block[v] = block[v - 1] + (place[v] < place[v - 1] ? 1 : 0);
    int t = 0;
    for (int bit = 0; block[n] >> bit; bit++) {
        plan[t] = (char*)calloc(n + 1, 1);
        for (int v = 1; v <= n; v++) plan[t][v - 1] = (block[v] >> bit & 1) ? '1' : '0';
        t++;
    }
    free(place);
    free(block);
    return t;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* queue = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &queue[i]);
    char* plan[32];
    int t = whistle_plan(n, queue, plan);
    printf("%d\n", t);
    for (int i = 0; i < t; i++) {
        puts(plan[i]);
        free(plan[i]);
    }
    free(queue);
    return 0;
}
