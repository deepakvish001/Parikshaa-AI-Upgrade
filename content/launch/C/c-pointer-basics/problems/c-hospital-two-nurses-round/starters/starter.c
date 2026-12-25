#include <stdio.h>

// Write next_bed and trade_places here.
void next_bed(int **at, int *beds, int n) {
}
void trade_places(int **a, int **b) {
}

int main(void) {
    static int beds[1000];
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &beds[i]);
    int *a = beds;
    int *b = beds + n - 1;
    while (q--) {
        char op, who;
        scanf(" %c %c", &op, &who);
        if (op == 'N') next_bed(who == 'A' ? &a : &b, beds, n);
        else if (op == 'G') *(who == 'A' ? a : b) += 1;
        else trade_places(&a, &b);
        printf("%d %d\n", (int)(a - beds) + 1, (int)(b - beds) + 1);
    }
    for (int i = 0; i < n; i++) printf("%d%c", beds[i], i + 1 < n ? ' ' : '\n');
    return 0;
}
