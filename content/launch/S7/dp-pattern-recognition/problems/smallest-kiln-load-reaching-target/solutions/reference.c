#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int smallest_load(int n, const int* weight, int w) {
    int total = 0;
    for (int i = 0; i < n; i++) total += weight[i];
    char* can = (char*)calloc(total + 1, 1);
    can[0] = 1;
    for (int i = 0; i < n; i++)
        for (int s = total; s >= weight[i]; s--) can[s] |= can[s - weight[i]];
    int answer = -1;
    for (int s = w; s <= total; s++)
        if (can[s]) {
            answer = s;
            break;
        }
    free(can);
    return answer;
}

int main(void) {
    int n, w;
    if (scanf("%d %d", &n, &w) != 2) return 0;
    int weight[100];
    for (int i = 0; i < n; i++) scanf("%d", &weight[i]);
    printf("%d\n", smallest_load(n, weight, w));
    return 0;
}
