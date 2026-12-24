#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int last_boat(int n, const int* weight, int k, const int* cap) {
    static int later[17][101];
    for (int i = 0; i < n; i++) {
        later[i][k] = k;
        for (int b = k - 1; b >= 0; b--) later[i][b] = cap[b] >= weight[i] ? b : later[i][b + 1];
    }
    int size = 1 << n;
    int* boat_of = (int*)malloc(size * sizeof(int));
    int* load = (int*)calloc(size, sizeof(int));
    for (int m = 0; m < size; m++) boat_of[m] = k;
    boat_of[0] = 0;
    for (int mask = 0; mask + 1 < size; mask++) {
        int boat = boat_of[mask], used = load[mask];
        if (boat == k) continue;
        for (int i = 0; i < n; i++) {
            if (mask >> i & 1) continue;
            int b = boat, u;
            if (weight[i] <= cap[boat] - used) {
                u = used + weight[i];
            } else {
                b = later[i][boat + 1];
                u = weight[i];
            }
            int m = mask | 1 << i;
            if (b < boat_of[m] || (b == boat_of[m] && u < load[m])) {
                boat_of[m] = b;
                load[m] = u;
            }
        }
    }
    int answer = boat_of[size - 1] < k ? boat_of[size - 1] + 1 : -1;
    free(boat_of);
    free(load);
    return answer;
}

int main(void) {
    int n, k, weight[17], cap[100];
    if (scanf("%d %d", &n, &k) != 2) return 0;
    for (int i = 0; i < n; i++)
        if (scanf("%d", &weight[i]) != 1) return 0;
    for (int i = 0; i < k; i++)
        if (scanf("%d", &cap[i]) != 1) return 0;
    printf("%d\n", last_boat(n, weight, k, cap));
    return 0;
}
