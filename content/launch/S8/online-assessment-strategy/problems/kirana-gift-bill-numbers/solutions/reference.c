#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the bill number for each mark, or -1, into answer. */
void gift_bills(int n, const long long* bill, int q, const long long* mark, int* answer) {
    long long* total = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 0; i < n; i++) total[i + 1] = total[i] + bill[i];
    for (int k = 0; k < q; k++) {
        int low = 1, high = n + 1;
        while (low < high) {
            int mid = (low + high) / 2;
            if (total[mid] >= mark[k]) high = mid;
            else low = mid + 1;
        }
        answer[k] = low <= n ? low : -1;
    }
    free(total);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    long long* bill = (long long*)malloc(n * sizeof(long long));
    long long* mark = (long long*)malloc(q * sizeof(long long));
    int* answer = (int*)calloc(q, sizeof(int));
    for (int i = 0; i < n; i++) scanf("%lld", &bill[i]);
    for (int i = 0; i < q; i++) scanf("%lld", &mark[i]);
    gift_bills(n, bill, q, mark, answer);
    for (int i = 0; i < q; i++) printf("%d ", answer[i]);
    printf("\n");
    free(bill);
    free(mark);
    free(answer);
    return 0;
}
