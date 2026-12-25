#include <stdio.h>
#include <stdlib.h>
#include <string.h>

void print_slip(long roll, char house, const char *name, long long fund, unsigned int locker, double km) {
    // TODO: your code here
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) {
        long roll;
        char house, name[32];
        long long fund;
        unsigned int locker;
        double km;
        if (scanf("%ld %c %15s %lld %u %lf", &roll, &house, name, &fund, &locker, &km) != 6) return 0;
        print_slip(roll, house, name, fund, locker, km);
    }
    return 0;
}
