#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Write the ranks around the circle into out (starting with 1) and return 1, or return 0. */
int arrange_stand(int n, long long s, int* out) {
    if (s % 2 || s < 2LL * n - 2 || s > 2LL * (n / 2) * ((n + 1) / 2)) return 0;
    long long half = s / 2;
    long long t = 1;
    while (t + 1 <= n / 2 && n - 1 + t * t <= half) t++;
    long long extra = half + t * (t + 1) / 2 - n;
    int count = (int)t - 1;
    int* peaks = (int*)malloc(sizeof(int) * (count + 1));
    for (int i = 0; i < count; i++) {
        peaks[i] = (int)t + 1 + i;
        extra -= peaks[i];
    }
    long long room = n - 2 * t;
    for (int i = count - 1; i >= 0; i--) {
        long long step = room < extra ? room : extra;
        peaks[i] += (int)step;
        extra -= step;
    }
    char* chosen = (char*)calloc(n + 1, 1);
    for (int i = 0; i < count; i++) chosen[peaks[i]] = 1;
    int size = 0;
    out[size++] = 1;
    for (int v = (int)t + 1; v < n; v++)
        if (!chosen[v]) out[size++] = v;
    out[size++] = n;
    for (int i = 0; i < count; i++) {
        out[size++] = i + 2;
        out[size++] = peaks[i];
    }
    free(peaks);
    free(chosen);
    return 1;
}

int main(void) {
    int n;
    long long s;
    if (scanf("%d %lld", &n, &s) != 2) return 0;
    int* out = (int*)malloc(sizeof(int) * (n + 1));
    if (arrange_stand(n, s, out)) {
        for (int i = 0; i < n; i++) printf("%d ", out[i]);
        printf("\n");
    } else {
        printf("-1\n");
    }
    free(out);
    return 0;
}
