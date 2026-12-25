#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Booking i pairs assistant a[i] with customer c[i]. Write a slot (1..d) for each booking into slot. */
void assign_slots(int n, int d, const int* a, const int* c, int* slot) {
    /* TODO: your code here */
    return;
}

int main(void) {
    int n, d;
    if (scanf("%d %d", &n, &d) != 2) return 0;
    int m = n * d;
    int* a = (int*)malloc(sizeof(int) * m);
    int* c = (int*)malloc(sizeof(int) * m);
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &c[i]);
    /* solve and print */
    free(a);
    free(c);
    return 0;
}
