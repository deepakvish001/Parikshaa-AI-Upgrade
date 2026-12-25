#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int most_bricks(int r, int c, const int* yard, int k) {
    const int none = -1000000000;
    static int right[150][21], down[150][21];
    for (int i = 0; i < r; i++) {
        for (int j = 0; j < c; j++) {
            int here = yard[i * c + j];
            int new_right[21], new_down[21];
            for (int t = 0; t <= k; t++) {
                new_right[t] = none;
                new_down[t] = none;
                if (i == 0 && j == 0) {
                    if (t == 0) new_right[t] = new_down[t] = here;
                    continue;
                }
                if (j) {
                    int turned = t ? down[j - 1][t - 1] : none;
                    new_right[t] = (right[j - 1][t] > turned ? right[j - 1][t] : turned) + here;
                }
                if (i) {
                    int turned = t ? right[j][t - 1] : none;
                    new_down[t] = (down[j][t] > turned ? down[j][t] : turned) + here;
                }
            }
            for (int t = 0; t <= k; t++) {
                right[j][t] = new_right[t];
                down[j][t] = new_down[t];
            }
        }
    }
    int answer = -1;
    for (int t = 0; t <= k; t++) {
        if (right[c - 1][t] > answer) answer = right[c - 1][t];
        if (down[c - 1][t] > answer) answer = down[c - 1][t];
    }
    return answer;
}

int main(void) {
    int r, c, k;
    if (scanf("%d %d %d", &r, &c, &k) != 3) return 0;
    static int yard[22500];
    for (int i = 0; i < r * c; i++) scanf("%d", &yard[i]);
    printf("%d\n", most_bricks(r, c, yard, k));
    return 0;
}
