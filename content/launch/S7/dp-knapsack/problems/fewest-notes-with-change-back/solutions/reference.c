#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int fewest_notes(int n, int x, const int* value) {
    int big = 0;
    for (int i = 0; i < n; i++) if (value[i] > big) big = value[i];
    int back = big * big, limit = x + back, none = 1000000000;
    int* fewest = (int*)malloc((limit + 1) * sizeof(int));
    fewest[0] = 0;
    for (int s = 1; s <= limit; s++) fewest[s] = none;
    for (int i = 0; i < n; i++) {
        for (int s = value[i]; s <= limit; s++) {
            if (fewest[s - value[i]] + 1 < fewest[s]) fewest[s] = fewest[s - value[i]] + 1;
        }
    }
    int answer = none;
    for (int r = 0; r <= back; r++) {
        if (fewest[x + r] < none && fewest[r] < none && fewest[x + r] + fewest[r] < answer) {
            answer = fewest[x + r] + fewest[r];
        }
    }
    free(fewest);
    return answer < none ? answer : -1;
}

int main(void) {
    int n, x, value[50];
    if (scanf("%d %d", &n, &x) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &value[i]);
    printf("%d\n", fewest_notes(n, x, value));
    return 0;
}
