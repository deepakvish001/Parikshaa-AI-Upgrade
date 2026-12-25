#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the first plan in dictionary order with total effort k, or "-1". The caller frees it. */
char* plan_pile(int n, long long k) {
    char* plan = (char*)calloc(2 * (size_t)n + 3, 1);
    if (k < n || k > (long long)n * (n + 1) / 2) {
        strcpy(plan, "-1");
        return plan;
    }
    long long height = 0, left = n, need = k;
    int at = 0;
    while (left > 0) {
        if (height + 1 + (left - 1) <= need) {
            height++;
            need -= height;
            left--;
            plan[at++] = 'L';
        } else {
            height--;
            plan[at++] = 'U';
        }
    }
    while (height-- > 0) plan[at++] = 'U';
    return plan;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        long long k;
        if (scanf("%d %lld", &n, &k) != 2) return 0;
        char* plan = plan_pile(n, k);
        puts(plan);
        free(plan);
    }
    return 0;
}
