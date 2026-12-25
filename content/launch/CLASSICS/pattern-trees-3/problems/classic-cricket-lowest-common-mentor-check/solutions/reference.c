#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Players are 1..n, player 1 is at the top, 0 means nobody. Returns a jersey number or -1. */
int common_mentor(int n, int a, int b, const int* jersey, const int* left, const int* right) {
    int* order = (int*)malloc(n * sizeof(int));
    int* found = (int*)calloc(n + 1, sizeof(int));
    int size = 1, answer = -1;
    order[0] = 1;
    for (int i = 0; i < size; i++) {
        int player = order[i];
        if (left[player]) order[size++] = left[player];
        if (right[player]) order[size++] = right[player];
    }
    for (int i = n - 1; i >= 0; i--) {
        int player = order[i];
        int mask = found[left[player]] | found[right[player]];
        if (jersey[player] == a) mask |= 1;
        if (jersey[player] == b) mask |= 2;
        found[player] = mask;
        if (mask == 3) {
            answer = jersey[player];
            break;
        }
    }
    free(order);
    free(found);
    return answer;
}

int main(void) {
    int n, a, b;
    if (scanf("%d %d %d", &n, &a, &b) != 3) return 0;
    int* jersey = (int*)calloc(n + 1, sizeof(int));
    int* left = (int*)calloc(n + 1, sizeof(int));
    int* right = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d %d %d", &jersey[i], &left[i], &right[i]);
    printf("%d\n", common_mentor(n, a, b, jersey, left, right));
    free(jersey);
    free(left);
    free(right);
    return 0;
}
