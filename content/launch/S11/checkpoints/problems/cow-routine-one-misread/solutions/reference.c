#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 67108859LL
static char text[200005];
static void z_array(const char* s, int n, int* z) {
    int left = 0, right = 0;
    z[0] = n;
    for (int i = 1; i < n; i++) {
        int k = 0;
        if (i < right) k = right - i < z[i - left] ? right - i : z[i - left];
        while (i + k < n && s[k] == s[i + k]) k++;
        z[i] = k;
        if (i + k > right) {
            left = i;
            right = i + k;
        }
    }
}
static long long part(const long long* h, const long long* power, int a, int size) {
    return ((h[a + size] - h[a] * power[size]) % MOD + MOD) % MOD;
}
/* Returns the smallest possible routine and writes the number of possible routines. */
int routines(const char* s, int* total_out) {
    int n = strlen(s);
    char* reversed = (char*)malloc(n + 1);
    for (int i = 0; i < n; i++) reversed[i] = s[n - 1 - i];
    reversed[n] = 0;
    int* z = (int*)malloc(n * sizeof(int));
    int* back = (int*)malloc(n * sizeof(int));
    z_array(s, n, z);
    z_array(reversed, n, back);
    long long* h = (long long*)malloc((n + 1) * sizeof(long long));
    long long* power = (long long*)malloc((n + 1) * sizeof(long long));
    long long base = 1000 + (long long)(((unsigned long long)time(NULL) * 2654435761ULL ^ (unsigned long long)(size_t)h) % (MOD - 2000));
    h[0] = 0;
    power[0] = 1;
    for (int i = 0; i < n; i++) {
        h[i + 1] = (h[i] * base + s[i]) % MOD;
        power[i + 1] = power[i] * base % MOD;
    }
    int smallest = 0, total = 0;
    for (int p = 1; p < n; p++) {
        int first = z[p];
        int last = n - p - 1 - back[p];
        int good = 0;
        if (first == n - p) good = 1;
        else if (first == last) good = first < p || first + 2 * p >= n;
        else if (last - first == p && s[first] == s[last + p]) good = part(h, power, first + 1, p - 1) == part(h, power, first + p + 1, p - 1);
        total += good;
        if (good && smallest == 0) smallest = p;
    }
    free(reversed);
    free(z);
    free(back);
    free(h);
    free(power);
    *total_out = total;
    return smallest;
}

int main(void) {
    if (scanf("%200000s", text) != 1) return 0;
    int total;
    int smallest = routines(text, &total);
    printf("%d %d\n", smallest, total);
    return 0;
}
