#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a[0..n-1] are the beep intervals. Returns the machine number from 1 and writes L / L'. */
int best_switch(int n, const int* a, long long* best_value) {
    const int top = 1000001;
    int* spf = (int*)calloc(top, sizeof(int));
    int* first = (int*)calloc(top, sizeof(int));
    int* second = (int*)calloc(top, sizeof(int));
    for (int i = 2; i < top; i++)
        if (!spf[i])
            for (int j = i; j < top; j += i)
                if (!spf[j]) spf[j] = i;
    for (int i = 0; i < n; i++) {
        for (int x = a[i]; x > 1;) {
            int p = spf[x], e = 0;
            while (x % p == 0) x /= p, e++;
            if (e > first[p]) {
                second[p] = first[p];
                first[p] = e;
            } else if (e > second[p]) {
                second[p] = e;
            }
        }
    }
    int machine = 1;
    long long best = 1;
    for (int i = 0; i < n; i++) {
        long long value = 1;
        for (int x = a[i]; x > 1;) {
            int p = spf[x], e = 0;
            while (x % p == 0) x /= p, e++;
            if (e == first[p])
                for (int t = second[p]; t < e; t++) value *= p;
        }
        if (value > best) {
            machine = i + 1;
            best = value;
        }
    }
    free(spf);
    free(first);
    free(second);
    *best_value = best;
    return machine;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    long long value;
    int machine = best_switch(n, a, &value);
    printf("%d %lld\n", machine, value);
    free(a);
    return 0;
}
