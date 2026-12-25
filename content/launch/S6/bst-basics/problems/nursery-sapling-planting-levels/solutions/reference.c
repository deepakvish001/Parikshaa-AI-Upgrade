#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the level of each sapling into levels, 0 for a repeat. */
void plant_levels(int n, const int* tags, int* levels) {
    int* left = (int*)malloc(n * sizeof(int));
    int* right = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) left[i] = right[i] = -1;
    for (int i = 0; i < n; i++) {
        int t = tags[i], level = 1;
        if (i > 0) {
            int node = 0;
            while (1) {
                if (tags[node] == t) {
                    level = 0;
                    break;
                }
                int* side = t < tags[node] ? left : right;
                level++;
                if (side[node] == -1) {
                    side[node] = i;
                    break;
                }
                node = side[node];
            }
        }
        levels[i] = level;
    }
    free(left);
    free(right);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* tags = (int*)malloc(n * sizeof(int));
    int* levels = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &tags[i]);
    plant_levels(n, tags, levels);
    for (int i = 0; i < n; i++) printf("%d ", levels[i]);
    printf("\n");
    return 0;
}
