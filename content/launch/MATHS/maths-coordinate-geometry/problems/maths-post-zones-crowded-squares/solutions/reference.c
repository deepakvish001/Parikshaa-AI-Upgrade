#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* zones[i] is {x1, y1, x2, y2}. Returns the crowded area and writes the largest depth. */
int crowded_area(int n, int k, int (*zones)[4], int* largest) {
    static int diff[1001][1001];
    for (int i = 0; i < n; i++) {
        int x1 = zones[i][0], y1 = zones[i][1], x2 = zones[i][2], y2 = zones[i][3];
        diff[y1][x1]++;
        diff[y1][x2]--;
        diff[y2][x1]--;
        diff[y2][x2]++;
    }
    int area = 0, deepest = 0;
    for (int y = 0; y < 1001; y++)
        for (int x = 1; x < 1001; x++) diff[y][x] += diff[y][x - 1];
    for (int y = 0; y < 1001; y++) {
        for (int x = 0; x < 1001; x++) {
            if (y > 0) diff[y][x] += diff[y - 1][x];
            if (diff[y][x] >= k) area++;
            if (diff[y][x] > deepest) deepest = diff[y][x];
        }
    }
    *largest = deepest;
    return area;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int (*zones)[4] = malloc(sizeof(int[4]) * n);
    for (int i = 0; i < n; i++) scanf("%d %d %d %d", &zones[i][0], &zones[i][1], &zones[i][2], &zones[i][3]);
    int deepest;
    int area = crowded_area(n, k, zones, &deepest);
    printf("%d %d\n", area, deepest);
    free(zones);
    return 0;
}
