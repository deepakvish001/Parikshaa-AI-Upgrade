#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the coupling time of every wagon into ans, -1 if never. */
void coupling_times(int n, const int* pos, const int* speed, double* ans) {
    int* st = (int*)malloc(n * sizeof(int));
    int top = 0;
    for (int i = n - 1; i >= 0; i--) {
        ans[i] = -1;
        while (top > 0) {
            int j = st[top - 1];
            if (speed[i] > speed[j]) {
                double t = (double)(pos[j] - pos[i]) / (speed[i] - speed[j]);
                if (ans[j] < 0 || t < ans[j]) {
                    ans[i] = t;
                    break;
                }
            }
            top--;
        }
        st[top++] = i;
    }
    free(st);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* pos = (int*)calloc(n, sizeof(int));
    int* speed = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &pos[i], &speed[i]);
    double* ans = (double*)calloc(n, sizeof(double));
    coupling_times(n, pos, speed, ans);
    for (int i = 0; i < n; i++) {
        if (i) putchar(' ');
        if (ans[i] < 0) printf("-1");
        else {
            long long micro = (long long)(ans[i] * 1e6 + 0.5);
            printf("%lld.%06lld", micro / 1000000, micro % 1000000);
        }
    }
    printf("\n");
    free(pos);
    free(speed);
    free(ans);
    return 0;
}
