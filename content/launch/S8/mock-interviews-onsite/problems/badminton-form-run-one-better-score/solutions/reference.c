#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the form run of every match to run. */
void form_runs(int n, const int* points, int* run) {
    int* none = (int*)malloc(n * sizeof(int));
    int* one = (int*)malloc(n * sizeof(int));
    int* moved = (int*)malloc(n * sizeof(int));
    int a = 0, b = 0;
    for (int i = 0; i < n; i++) run[i] = i + 1;
    for (int j = n - 1; j >= 0; j--) {
        int value = points[j];
        while (b > 0 && points[one[b - 1]] < value) {
            int i = one[--b];
            run[i] = i - j;
        }
        int m = 0;
        while (a > 0 && points[none[a - 1]] < value) moved[m++] = none[--a];
        while (m > 0) one[b++] = moved[--m];
        none[a++] = j;
    }
    free(none);
    free(one);
    free(moved);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* points = (int*)malloc(n * sizeof(int));
    int* run = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &points[i]);
    form_runs(n, points, run);
    for (int i = 0; i < n; i++) printf("%d ", run[i]);
    printf("\n");
    return 0;
}
