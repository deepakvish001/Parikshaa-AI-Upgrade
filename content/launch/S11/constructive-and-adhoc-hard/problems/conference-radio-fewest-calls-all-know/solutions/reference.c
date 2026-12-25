#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes each call's size into size[] and all members, call after call, into who[]. Returns the number of calls. */
int radio_calls(int n, int k, int* size, int* who) {
    int q = 0, m = 0;
    if (n == 1) return 0;
    if (n <= k) {
        for (int v = 1; v <= n; v++) who[m++] = v;
        size[0] = n;
        return 1;
    }
    if ((long long)k * k < n) {
        int core = k * k;
        for (int round = 0; round < 2; round++) {
            for (int j = 0, a = core + 1; a <= n; j++, a += k - 1) {
                int from = m;
                who[m++] = j % core + 1;
                for (int v = a; v <= n && v < a + k - 1; v++) who[m++] = v;
                size[q++] = m - from;
            }
            if (round == 1) break;
            for (int i = 0; i < k; i++) {
                for (int j = 0; j < k; j++) who[m++] = i * k + j + 1;
                size[q++] = k;
            }
            for (int j = 0; j < k; j++) {
                for (int i = 0; i < k; i++) who[m++] = i * k + j + 1;
                size[q++] = k;
            }
        }
        return q;
    }
    int r = (n + k - 1) / k, s = n - (r - 1) * k, informed = 1, many = 0;
    int* rest = (int*)malloc(sizeof(int) * (n + 1));
    if (r - 1 + s <= k) {
        for (int i = 0; i < r - 1; i++) {
            for (int j = 1; j <= k; j++) who[m++] = i * k + j;
            size[q++] = k;
            for (int j = 2; j <= k; j++) rest[many++] = i * k + j;
        }
        for (int i = 0; i < r - 1; i++) who[m++] = i * k + 1;
        for (int v = (r - 1) * k + 1; v <= n; v++) who[m++] = v;
        size[q++] = r - 1 + s;
    } else {
        int* left = (int*)malloc(sizeof(int) * r);
        for (int g = 0; g < r; g++) {
            left[g] = (n - g + r - 1) / r;
            for (int j = 0; j < left[g]; j++) who[m++] = g + 1 + j * r;
            size[q++] = left[g];
        }
        int first_mix = m;
        for (;;) {
            int all = 1;
            for (int g = 0; g < r; g++)
                if (left[g] == 0) all = 0;
            if (!all) break;
            int from = m;
            for (int g = 0; g < r; g++) {
                left[g]--;
                who[m++] = g + 1 + left[g] * r;
            }
            while (m - from < k) {
                int best = 0;
                for (int g = 1; g < r; g++)
                    if (left[g] > left[best]) best = g;
                if (left[best] == 0) break;
                left[best]--;
                who[m++] = best + 1 + left[best] * r;
            }
            size[q++] = m - from;
        }
        informed = who[first_mix];
        for (int g = 0; g < r; g++)
            for (int j = 0; j < left[g]; j++) rest[many++] = g + 1 + j * r;
        free(left);
    }
    for (int a = 0; a < many; a += k - 1) {
        int from = m;
        who[m++] = informed;
        for (int b = a; b < many && b < a + k - 1; b++) who[m++] = rest[b];
        size[q++] = m - from;
    }
    free(rest);
    return q;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, k;
        if (scanf("%d %d", &n, &k) != 2) return 0;
        int* size = (int*)malloc(sizeof(int) * (4 * n + 8));
        int* who = (int*)malloc(sizeof(int) * (8 * n + 8));
        int q = radio_calls(n, k, size, who);
        printf("%d\n", q);
        for (int i = 0, at = 0; i < q; i++) {
            printf("%d", size[i]);
            for (int j = 0; j < size[i]; j++) printf(" %d", who[at++]);
            printf("\n");
        }
        free(size);
        free(who);
    }
    return 0;
}
