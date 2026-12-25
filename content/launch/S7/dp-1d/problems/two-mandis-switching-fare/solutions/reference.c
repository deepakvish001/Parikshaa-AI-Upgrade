#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long best_earning(int n, const int* river, const int* station, int f) {
    long long at_river = river[0], at_station = station[0];
    for (int i = 1; i < n; i++) {
        long long a = river[i] + (at_river > at_station - f ? at_river : at_station - f);
        long long b = station[i] + (at_station > at_river - f ? at_station : at_river - f);
        at_river = a;
        at_station = b;
    }
    return at_river > at_station ? at_river : at_station;
}

int main(void) {
    int n, f;
    if (scanf("%d %d", &n, &f) != 2) return 0;
    int* river = (int*)malloc(n * sizeof(int));
    int* station = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &river[i]);
    for (int i = 0; i < n; i++) scanf("%d", &station[i]);
    printf("%lld\n", best_earning(n, river, station, f));
    free(river);
    free(station);
    return 0;
}
