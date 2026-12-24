#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int best_pay(int n, const int* days, const int* due, const int* pay) {
    static int best[10005];
    int order[100];
    for (int i = 0; i < n; i++) {
        int j = i;
        while (j > 0 && due[order[j - 1]] > due[i]) {
            order[j] = order[j - 1];
            j--;
        }
        order[j] = i;
    }
    int answer = 0;
    for (int k = 0; k < n; k++) {
        int i = order[k];
        for (int t = due[i]; t >= days[i]; t--) {
            if (best[t - days[i]] + pay[i] > best[t]) best[t] = best[t - days[i]] + pay[i];
            if (best[t] > answer) answer = best[t];
        }
    }
    return answer;
}

int main(void) {
    int n, days[100], due[100], pay[100];
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d %d %d", &days[i], &due[i], &pay[i]);
    printf("%d\n", best_pay(n, days, due, pay));
    return 0;
}
