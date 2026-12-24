#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return 1 if some packets weigh exactly t, else 0. */
int can_sow(int n, int t, const int* w) {
    char* can = (char*)calloc(t + 1, 1);
    can[0] = 1;
    for (int i = 0; i < n; i++) {
        for (int s = t; s >= w[i]; s--) {
            if (can[s - w[i]]) can[s] = 1;
        }
    }
    int result = can[t];
    free(can);
    return result;
}

int main(void) {
    int n, t;
    if (scanf("%d %d", &n, &t) != 2) return 0;
    int w[100];
    for (int i = 0; i < n; i++) scanf("%d", &w[i]);
    printf("%s\n", can_sow(n, t, w) ? "yes" : "no");
    return 0;
}
