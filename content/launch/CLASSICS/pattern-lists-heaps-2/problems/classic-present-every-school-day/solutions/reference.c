#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* lists[i] has sizes[i] sorted values. Writes the common values into result and returns their count. */
int common_values(int k, int** lists, const int* sizes, int* result) {
    int found = 0;
    for (int i = 0; i < k; i++) {
        if (sizes[i] == 0) return 0;
    }
    int* pos = (int*)calloc(k, sizeof(int));
    int target = lists[0][0], agree = 0, i = 0;
    while (1) {
        int p = pos[i];
        while (p < sizes[i] && lists[i][p] < target) p++;
        pos[i] = p;
        if (p == sizes[i]) break;
        int value = lists[i][p];
        if (value == target) {
            agree++;
        } else {
            target = value;
            agree = 1;
        }
        if (agree == k) {
            result[found++] = target;
            target++;
            agree = 0;
        }
        i = (i + 1) % k;
    }
    free(pos);
    return found;
}

int main(void) {
    int k;
    if (scanf("%d", &k) != 1) return 0;
    int** lists = (int**)malloc(k * sizeof(int*));
    int* sizes = (int*)malloc(k * sizeof(int));
    for (int i = 0; i < k; i++) {
        if (scanf("%d", &sizes[i]) != 1) return 0;
        lists[i] = (int*)malloc((sizes[i] + 1) * sizeof(int));
        for (int j = 0; j < sizes[i]; j++) {
            if (scanf("%d", &lists[i][j]) != 1) return 0;
        }
    }
    int* result = (int*)malloc((sizes[0] + 1) * sizeof(int));
    int found = common_values(k, lists, sizes, result);
    printf("%d\n", found);
    for (int i = 0; i < found; i++) printf("%d ", result[i]);
    printf("\n");
    return 0;
}
