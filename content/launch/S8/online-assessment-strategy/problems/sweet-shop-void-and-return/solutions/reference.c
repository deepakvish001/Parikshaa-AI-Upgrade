#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* key[i] is 'S', 'V' or 'B'; price[i] matters only for 'S'. Writes the total after each key into shown. */
void bill_totals(int q, const char* key, const int* price, int* shown) {
    int* bill = (int*)malloc(q * sizeof(int));
    int* gone = (int*)malloc(q * sizeof(int));
    int on_bill = 0, voided = 0, total = 0;
    for (int i = 0; i < q; i++) {
        if (key[i] == 'S') {
            bill[on_bill++] = price[i];
            voided = 0;
            total += price[i];
        } else if (key[i] == 'V' && on_bill > 0) {
            gone[voided++] = bill[--on_bill];
            total -= gone[voided - 1];
        } else if (key[i] == 'B' && voided > 0) {
            bill[on_bill++] = gone[--voided];
            total += bill[on_bill - 1];
        }
        shown[i] = total;
    }
    free(bill);
    free(gone);
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    char* key = (char*)malloc(q);
    int* price = (int*)calloc(q, sizeof(int));
    int* shown = (int*)calloc(q, sizeof(int));
    for (int i = 0; i < q; i++) {
        scanf(" %c", &key[i]);
        if (key[i] == 'S') scanf("%d", &price[i]);
    }
    bill_totals(q, key, price, shown);
    for (int i = 0; i < q; i++) printf("%d\n", shown[i]);
    free(key);
    free(price);
    free(shown);
    return 0;
}
