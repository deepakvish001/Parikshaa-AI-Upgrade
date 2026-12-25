#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* rides[0..len-1] are the bus numbers of all students' lists. Returns the sum over pairs. */
long long shared_rides(int b, const int* rides, int len) {
    int* riders = (int*)calloc(b + 1, sizeof(int));
    long long total = 0;
    for (int i = 0; i < len; i++) {
        total += riders[rides[i]];
        riders[rides[i]]++;
    }
    free(riders);
    return total;
}

int main(void) {
    int n, b;
    if (scanf("%d %d", &n, &b) != 2) return 0;
    int* rides = (int*)calloc(100000, sizeof(int));
    int len = 0;
    for (int i = 0; i < n; i++) {
        int t;
        scanf("%d", &t);
        while (t-- > 0) scanf("%d", &rides[len++]);
    }
    printf("%lld\n", shared_rides(b, rides, len));
    free(rides);
    return 0;
}
