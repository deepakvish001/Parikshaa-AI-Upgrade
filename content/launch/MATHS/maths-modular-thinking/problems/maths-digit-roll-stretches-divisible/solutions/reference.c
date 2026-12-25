#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int compare(const void* x, const void* y) {
    long long a = *(const long long*)x, b = *(const long long*)y;
    return (a > b) - (a < b);
}

long long count_stretches(const char* s, long long k) {
    int n = strlen(s);
    long long m = k;
    int twos = 0, fives = 0;
    while (m % 2 == 0) { m /= 2; twos++; }
    while (m % 5 == 0) { m /= 5; fives++; }
    long long tail = k / m;
    int c = twos > fives ? twos : fives;
    int longFrom = c > 1 ? c : 1;
    long long* suf = (long long*)calloc(n + 1, sizeof(long long));
    long long power = 1 % m;
    for (int i = n - 1; i >= 0; i--) {
        suf[i] = ((s[i] - '0') * power + suf[i + 1]) % m;
        power = power * 10 % m;
    }
    long long* sorted = (long long*)malloc((n + 1) * sizeof(long long));
    memcpy(sorted, suf, (n + 1) * sizeof(long long));
    qsort(sorted, n + 1, sizeof(long long), compare);
    int* id = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) {
        long long* at = (long long*)bsearch(&suf[i], sorted, n + 1, sizeof(long long), compare);
        id[i] = (int)(at - sorted);
    }
    int* seen = (int*)calloc(n + 1, sizeof(int));
    long long total = 0;
    for (int r = 1; r <= n; r++) {
        if (r >= longFrom) seen[id[r - longFrom]]++;
        long long value = 0, place = 1;
        for (int length = 1; length <= c && length <= r; length++) {
            value = (value + (s[r - length] - '0') * place) % k;
            place = place * 10 % k;
            if (length < longFrom && value == 0) total++;
        }
        if (r >= longFrom && value % tail == 0) total += seen[id[r]];
    }
    free(suf);
    free(sorted);
    free(id);
    free(seen);
    return total;
}

int main(void) {
    static char s[100005];
    long long k;
    if (scanf("%100000s %lld", s, &k) != 2) return 0;
    printf("%lld\n", count_stretches(s, k));
    return 0;
}
