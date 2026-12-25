#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long level_cost(int n, const int* a, const int* up, const int* down) {
    int* key = (int*)malloc((n + 1) * sizeof(int));
    int* weight = (int*)malloc((n + 1) * sizeof(int));
    int size = 0;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        int at = size++;
        while (at > 0 && key[(at - 1) / 2] > a[i]) {
            key[at] = key[(at - 1) / 2];
            weight[at] = weight[(at - 1) / 2];
            at = (at - 1) / 2;
        }
        key[at] = a[i];
        weight[at] = up[i] + down[i];
        int need = down[i];
        while (need > 0) {
            int take = weight[0] < need ? weight[0] : need;
            total += (long long)take * (a[i] - key[0]);
            need -= take;
            weight[0] -= take;
            if (weight[0] == 0) {
                int last_key = key[--size], last_weight = weight[size], p = 0;
                while (2 * p + 1 < size) {
                    int c = 2 * p + 1;
                    if (c + 1 < size && key[c + 1] < key[c]) c++;
                    if (key[c] >= last_key) break;
                    key[p] = key[c];
                    weight[p] = weight[c];
                    p = c;
                }
                key[p] = last_key;
                weight[p] = last_weight;
            }
        }
    }
    free(key);
    free(weight);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    int* up = (int*)malloc(n * sizeof(int));
    int* down = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < n; i++) scanf("%d", &up[i]);
    for (int i = 0; i < n; i++) scanf("%d", &down[i]);
    printf("%lld\n", level_cost(n, a, up, down));
    return 0;
}
