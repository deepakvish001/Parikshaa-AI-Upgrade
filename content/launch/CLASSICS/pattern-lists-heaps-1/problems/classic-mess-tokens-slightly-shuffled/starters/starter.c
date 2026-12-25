#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Every token is at most k places from its sorted place. Sort the array in place. */
void sort_nearly(int n, int k, int* tokens) {
    /* TODO: your code here */
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* tokens = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &tokens[i]) != 1) return 0;
    }
    sort_nearly(n, k, tokens);
    for (int i = 0; i < n; i++) printf(i ? " %d" : "%d", tokens[i]);
    printf("\n");
    free(tokens);
    return 0;
}
