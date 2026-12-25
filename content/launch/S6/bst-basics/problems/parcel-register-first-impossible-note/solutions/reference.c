#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int first_bad(int m, const int* seen, int t) {
    int low = 0, high = 1000001, found = 0;
    for (int i = 0; i < m; i++) {
        int x = seen[i];
        if (found || x <= low || x >= high) return i + 1;
        if (x < t) low = x;
        else if (x > t) high = x;
        else found = 1;
    }
    return 0;
}

int main(void) {
    int m, t;
    if (scanf("%d %d", &m, &t) != 2) return 0;
    int* seen = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d", &seen[i]);
    printf("%d\n", first_bad(m, seen, t));
    return 0;
}
