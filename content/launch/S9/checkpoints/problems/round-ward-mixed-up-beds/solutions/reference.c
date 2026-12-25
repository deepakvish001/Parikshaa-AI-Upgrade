#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* p[i] is the patient in bed i + 1. Returns the fewest porter trips. */
int fewest_porter_trips(int n, const int* p) {
    if (n % 2 == 1) return 0;
    int trips = 0;
    for (int i = 0; i < n; i += 2) trips += 1 - p[i] % 2;
    return trips;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* p = (int*)malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) if (scanf("%d", &p[i]) != 1) return 0;
    printf("%d\n", fewest_porter_trips(n, p));
    return 0;
}
