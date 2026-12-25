#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long most_fun(const int* a, const int* b, int n) {
    long long music = 0, comedy = 0;
    for (int i = 0; i < n; i++) {
        long long stay = music + a[i];
        long long next_music = stay > comedy ? stay : comedy;
        long long other = comedy + b[i];
        comedy = other > music ? other : music;
        music = next_music;
    }
    return music > comedy ? music : comedy;
}

int main(void) {
    int n;
    static int a[60000], b[60000];
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < n; i++) scanf("%d", &b[i]);
    printf("%lld\n", most_fun(a, b, n));
    return 0;
}
