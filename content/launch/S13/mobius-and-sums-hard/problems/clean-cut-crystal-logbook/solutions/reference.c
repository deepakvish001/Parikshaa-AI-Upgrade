#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL

long long root(long long x) {
    long long r = (long long)sqrt((double)x);
    while (r * r > x) r--;
    while ((r + 1) * (r + 1) <= x) r++;
    return r;
}

long long* numbers(int size) {
    return (long long*)calloc(size + 1, sizeof(long long));
}

/* Return the number of possible logs for a crystal of n grams, modulo MOD. */
long long count_logs(long long n) {
    int top = (int)root(n);
    long long* mu = numbers(top);
    char* composite = (char*)calloc(top + 1, 1);
    for (int i = 1; i <= top; i++) mu[i] = 1;
    for (int p = 2; p <= top; p++) {
        if (composite[p]) continue;
        for (int j = p; j <= top; j += p) {
            composite[j] = 1;
            mu[j] = -mu[j];
        }
        for (long long j = (long long)p * p; j <= top; j += (long long)p * p) mu[j] = 0;
    }
    long long want = (long long)pow((double)n, 0.62) + 1;
    int size = (int)(want < n ? want : n);
    char* is_free = (char*)malloc(size + 1);
    memset(is_free, 1, size + 1);
    is_free[0] = 0;
    for (long long d = 2; d * d <= size; d++) {
        for (long long j = d * d; j <= size; j += d * d) is_free[j] = 0;
    }
    int many = 0;
    int* settings = (int*)malloc((size + 1) * sizeof(int));
    for (int i = 2; i <= size; i++) {
        if (is_free[i]) settings[many++] = i;
    }
    long long *exact = numbers(size), *logs = numbers(size), *clean = numbers(size);
    exact[1] = 1;
    for (int v = 1; v <= size / 2; v++) {
        exact[v] %= MOD;
        for (int z = 0; z < many && settings[z] <= size / v; z++) exact[v * settings[z]] += exact[v];
    }
    for (int v = 1; v <= size; v++) {
        exact[v] %= MOD;
        logs[v] = (logs[v - 1] + exact[v]) % MOD;
        clean[v] = clean[v - 1] + is_free[v];
    }
    int far = (int)(n / size);
    long long *big_clean = numbers(far), *big_logs = numbers(far);
    for (int j = 1; j <= far; j++) {
        long long x = n / j;
        for (long long d = 1; d * d <= x; d++) big_clean[j] += mu[d] * (x / (d * d));
    }
    for (int j = far; j >= 1; j--) {
        long long x = n / j, s = root(x);
        long long found = 1 + MOD - logs[s] * clean[s] % MOD;
        for (int z = 0; z < many && settings[z] <= s; z++) {
            long long i = settings[z];
            found += j * i <= far ? big_logs[j * i] : logs[x / i];
        }
        for (long long v = 1; v <= s; v++) {
            long long upto = j * v <= far ? big_clean[j * v] : clean[x / v];
            found += exact[v] * upto % MOD;
        }
        big_logs[j] = found % MOD;
    }
    long long answer = big_logs[1];
    free(mu);
    free(composite);
    free(is_free);
    free(settings);
    free(exact);
    free(logs);
    free(clean);
    free(big_clean);
    free(big_logs);
    return answer;
}

int main(void) {
    long long n;
    if (scanf("%lld", &n) != 1) return 0;
    printf("%lld\n", count_logs(n));
    return 0;
}
