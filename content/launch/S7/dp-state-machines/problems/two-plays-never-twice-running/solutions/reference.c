#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int best_season(int n, const int* comedy, const int* drama) {
    int off = 0, com = 0, dra = 0;
    for (int i = 0; i < n; i++) {
        int newOff = off > com ? off : com;
        if (dra > newOff) newOff = dra;
        int newCom = comedy[i] + (off > dra ? off : dra);
        int newDra = drama[i] + (off > com ? off : com);
        off = newOff;
        com = newCom;
        dra = newDra;
    }
    int result = off > com ? off : com;
    return dra > result ? dra : result;
}

int main(void) {
    static int comedy[100000], drama[100000];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &comedy[i]);
    for (int i = 0; i < n; i++) scanf("%d", &drama[i]);
    printf("%d\n", best_season(n, comedy, drama));
    return 0;
}
