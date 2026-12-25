#include <stdio.h>

long long lost_money(int wasted, int price) {
    return (long long)(int)((unsigned)wasted * (unsigned)price);
}

double waste_percent(int wasted, int made) {
    return 100.0 * wasted / made;
}

char waste_grade(double percent) {
    return (char)('A' + (int)percent / 10);
}

int main(void) {
    int q, made, wasted, price;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        if (scanf("%d %d %d", &made, &wasted, &price) != 3) return 0;
        double percent = waste_percent(wasted, made);
        printf("%lld %.2f %c\n", lost_money(wasted, price), percent, waste_grade(percent));
    }
    return 0;
}
