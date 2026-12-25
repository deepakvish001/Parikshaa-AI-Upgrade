#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* beep and opened are strings of 0 and 1. Writes the two counts and returns 1, or returns 0 if nothing fits. */
int metal_range(int n, int r, const char* beep, const char* opened, int* fewest, int* most) {
    int* silent = (int*)calloc(n + 1, sizeof(int));
    int* last = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) silent[i + 1] = silent[i] + (beep[i] == '0');
    int at = -1;
    *most = 0;
    *fewest = 0;
    for (int i = 0; i < n; i++) {
        int from = i - r > 0 ? i - r : 0;
        int to = i + r + 1 < n ? i + r + 1 : n;
        if (opened[i] == '0' && silent[to] == silent[from]) {
            at = i;
            (*most)++;
        }
        last[i] = at;
    }
    int chosen = -1000000000, fits = 1;
    for (int i = 0; i < n; i++) {
        if (beep[i] == '1' && chosen < i - r) {
            chosen = last[i + r < n - 1 ? i + r : n - 1];
            if (chosen < 0 || chosen < i - r) {
                fits = 0;
                break;
            }
            (*fewest)++;
        }
    }
    free(silent);
    free(last);
    return fits;
}

int main(void) {
    int n, r;
    if (scanf("%d %d", &n, &r) != 2) return 0;
    char* beep = (char*)malloc(n + 1);
    char* opened = (char*)malloc(n + 1);
    if (scanf("%s %s", beep, opened) != 2) return 0;
    int fewest, most;
    if (metal_range(n, r, beep, opened, &fewest, &most)) printf("%d %d\n", fewest, most);
    else printf("-1\n");
    free(beep);
    free(opened);
    return 0;
}
