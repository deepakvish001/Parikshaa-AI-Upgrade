#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int *a = malloc(sizeof(int) * (size_t)n);   /* jar types, each 1, 2 or 3 */
    int end1 = 0, end2 = 0;
    for (int i = 0; i < n; i++) {
        scanf("%d", &a[i]);
        if (a[i] == 1) end1++;
        if (a[i] == 2) end2++;
    }
    end2 += end1;   /* zone of type 1: 0 .. end1 - 1, type 2: end1 .. end2 - 1, type 3: the rest */
    /* c[x][y]: how many jars of type x + 1 stand in the zone of type y + 1 */
    int c[3][3] = {{0}};
    for (int i = 0; i < n; i++) {
        int zone = i < end1 ? 0 : (i < end2 ? 1 : 2);
        c[a[i] - 1][zone]++;
    }
    int swaps = 0, left = 0;
    for (int x = 0; x < 3; x++) {
        for (int y = x + 1; y < 3; y++) {
            int two = c[x][y] < c[y][x] ? c[x][y] : c[y][x];
            swaps += two;
            left += c[x][y] + c[y][x] - 2 * two;
        }
    }
    swaps += 2 * (left / 3);
    printf("%d\n", swaps);
    free(a);
    return 0;
}
