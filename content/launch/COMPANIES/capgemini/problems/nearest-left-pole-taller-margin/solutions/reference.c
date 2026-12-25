#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* h holds the n heights from left to right. Write the pole numbers (from 1), 0 for none, into answer. */
void wire_poles(const int* h, int n, int d, int* answer) {
    int* stack = (int*)malloc(n * sizeof(int));
    int size = 0;
    for (int i = 0; i < n; i++) {
        int need = h[i] + d;
        int low = 0, high = size;
        while (low < high) {
            int mid = (low + high) / 2;
            if (h[stack[mid]] >= need) low = mid + 1;
            else high = mid;
        }
        answer[i] = low > 0 ? stack[low - 1] + 1 : 0;
        while (size > 0 && h[stack[size - 1]] <= h[i]) size--;
        stack[size++] = i;
    }
    free(stack);
}

int main(void) {
    int n, d;
    if (scanf("%d %d", &n, &d) != 2) return 0;
    int* h = (int*)malloc(n * sizeof(int));
    int* answer = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &h[i]);
    wire_poles(h, n, d, answer);
    for (int i = 0; i < n; i++) printf(i + 1 < n ? "%d " : "%d\n", answer[i]);
    free(h);
    free(answer);
    return 0;
}
