#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* years[0] is desk 1, who retires. Changes the array and returns the empty desk number. */
int fill_chairs(int* years, int n) {
    int i = 0;
    while (2 * i + 1 < n) {
        int c = 2 * i + 1;
        if (c + 1 < n && years[c + 1] > years[c]) c++;
        years[i] = years[c];
        i = c;
    }
    years[i] = 0;
    return i + 1;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* years = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &years[i]);
    printf("%d\n", fill_chairs(years, n));
    for (int i = 0; i < n; i++) printf("%d ", years[i]);
    printf("\n");
    free(years);
    return 0;
}
