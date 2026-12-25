#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int count_weighable(int n, const int* w) {
    static char reach[50001], later[50001];
    int total = 0, top = 0;
    for (int i = 0; i < n; i++) total += w[i];
    reach[0] = 1;
    for (int i = 0; i < n; i++) {
        int block = w[i];
        for (int d = 0; d <= total; d++) later[d] = reach[d];
        for (int d = 0; d <= top; d++)
            if (reach[d]) {
                later[d + block] = 1;
                later[abs(d - block)] = 1;
            }
        top += block;
        for (int d = 0; d <= total; d++) reach[d] = later[d];
    }
    int found = 0;
    for (int d = 1; d <= total; d++) found += reach[d];
    return found;
}

int main(void) {
    int n, w[200];
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &w[i]);
    printf("%d\n", count_weighable(n, w));
    return 0;
}
