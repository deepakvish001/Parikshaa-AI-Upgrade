#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long min_cost(int n, int k, const char* belt, const int* c) {
    char* seen = (char*)calloc(n, 1);
    long long total = 0;
    for (int start = 0; start < n; start++) {
        if (seen[start]) continue;
        int place = start, press = 0;
        long long on = 0, off = 0;
        while (!seen[place]) {
            seen[place] = 1;
            if (belt[place] == 'D') press ^= 1;
            if (press) on += c[place];
            else off += c[place];
            place = (place + k) % n;
        }
        if (press) {
            free(seen);
            return -1;
        }
        total += on < off ? on : off;
    }
    free(seen);
    return total;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    char* belt = (char*)malloc(n + 1);
    scanf("%s", belt);
    int* c = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &c[i]);
    printf("%lld\n", min_cost(n, k, belt, c));
    return 0;
}
