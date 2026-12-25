#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the stones into order and returns how many numbers it wrote (-1 alone when impossible). */
int heaviest_order(int n, long long total, int* order) {
    if (total < n || total > (long long)n * (n + 1) / 2) {
        order[0] = -1;
        return 1;
    }
    long long need = total - n;
    int lo = 1, hi = n, at = 0;
    for (long long left = n; left >= 2; left--) {
        long long run = lo - 1;
        long long most = (left - 1) * run + (left - 1) * (left - 2) / 2;
        long long extra = need - most;
        if (extra <= 0) {
            order[at++] = hi--;
            need -= run;
        } else if (extra < left - 1) {
            int pick = hi - (int)extra;
            order[at++] = pick;
            for (int stone = lo; stone <= hi; stone++)
                if (stone != pick) order[at++] = stone;
            return at;
        } else {
            order[at++] = lo++;
            need -= run + 1;
        }
    }
    order[at++] = lo;
    return at;
}

int main(void) {
    int n;
    long long total;
    if (scanf("%d %lld", &n, &total) != 2) return 0;
    int* order = (int*)calloc(n + 1, sizeof(int));
    int m = heaviest_order(n, total, order);
    for (int i = 0; i < m; i++) printf("%s%d", i ? " " : "", order[i]);
    printf("\n");
    free(order);
    return 0;
}
