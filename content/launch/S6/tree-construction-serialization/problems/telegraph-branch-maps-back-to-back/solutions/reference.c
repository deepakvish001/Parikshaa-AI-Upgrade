#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the number of complete maps and writes the zeros still needed. */
int read_maps(int m, const int* signal, int* missing) {
    int maps = 0, need = 0;
    for (int i = 0; i < m; i++) {
        if (need == 0) need = 1;
        need += signal[i] > 0 ? 1 : -1;
        if (need == 0) maps++;
    }
    *missing = need;
    return maps;
}

int main(void) {
    int m;
    if (scanf("%d", &m) != 1) return 0;
    int* signal = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d", &signal[i]);
    int missing;
    int maps = read_maps(m, signal, &missing);
    printf("%d %d\n", maps, missing);
    free(signal);
    return 0;
}
