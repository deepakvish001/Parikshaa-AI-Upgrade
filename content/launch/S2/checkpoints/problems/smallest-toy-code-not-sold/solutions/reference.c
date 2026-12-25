#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int first_unsold(int n, int k, const int* sale) {
    int* sold = (int*)calloc(k + 1, sizeof(int));
    for (int i = 0; i < n; i++) sold[sale[i]] = 1;
    int answer = 0;
    for (int code = 1; code <= k; code++) {
        if (sold[code] == 0) {
            answer = code;
            break;
        }
    }
    free(sold);
    return answer;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* sale = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &sale[i]);
    printf("%d\n", first_unsold(n, k, sale));
    free(sale);
    return 0;
}
