#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int fewest_boxes(int n, int x, const int* size) {
    int none = x + 1;
    int* fewest = (int*)malloc((x + 1) * sizeof(int));
    fewest[0] = 0;
    for (int c = 1; c <= x; c++) fewest[c] = none;
    for (int i = 0; i < n; i++) {
        int s = size[i];
        for (int c = s; c <= x; c++) {
            if (fewest[c - s] + 1 < fewest[c]) fewest[c] = fewest[c - s] + 1;
        }
    }
    int answer = fewest[x] < none ? fewest[x] : -1;
    free(fewest);
    return answer;
}

int main(void) {
    int n, x, size[100];
    if (scanf("%d %d", &n, &x) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &size[i]);
    printf("%d\n", fewest_boxes(n, x, size));
    return 0;
}
