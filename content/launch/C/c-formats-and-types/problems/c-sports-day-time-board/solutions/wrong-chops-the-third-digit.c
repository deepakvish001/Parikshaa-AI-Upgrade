#include <stdio.h>
#include <stdlib.h>
#include <string.h>

void print_runner(const char *name, int cut, double seconds) {
    printf("[%-8.*s][%7.2f]\n", cut, name, (long long)(seconds * 100) / 100.0);
}

int main(void) {
    int n, cut;
    if (scanf("%d %d", &n, &cut) != 2) return 0;
    for (int i = 0; i < n; i++) {
        char name[32];
        double seconds;
        if (scanf("%15s %lf", name, &seconds) != 2) return 0;
        print_runner(name, cut, seconds);
    }
    return 0;
}
