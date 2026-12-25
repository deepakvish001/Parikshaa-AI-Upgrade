#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* weight[i] and parent[i] belong to panda i (index 0 unused). Returns the generation and writes the gap. */
int widest_generation(int n, const int* weight, const int* parent, int* gap) {
    int* gen = (int*)calloc(n + 1, sizeof(int));
    int* low = (int*)calloc(n, sizeof(int));
    int* high = (int*)calloc(n, sizeof(int));
    int count = 1, best = 0;
    gen[1] = 1;
    low[0] = high[0] = weight[1];
    for (int i = 2; i <= n; i++) {
        int g = gen[parent[i]] + 1;
        gen[i] = g;
        if (g > count) {
            low[count] = high[count] = weight[i];
            count++;
        }
        if (weight[i] < low[g - 1]) low[g - 1] = weight[i];
        if (weight[i] > high[g - 1]) high[g - 1] = weight[i];
    }
    for (int g = 1; g < count; g++)
        if (high[g] - low[g] > high[best] - low[best]) best = g;
    *gap = high[best] - low[best];
    free(gen);
    free(low);
    free(high);
    return best + 1;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* weight = (int*)calloc(n + 1, sizeof(int));
    int* parent = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &weight[i]);
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    int gap;
    int g = widest_generation(n, weight, parent, &gap);
    printf("%d %d\n", g, gap);
    return 0;
}
