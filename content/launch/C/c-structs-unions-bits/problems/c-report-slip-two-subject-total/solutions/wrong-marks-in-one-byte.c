#include <stdio.h>

struct Student {
    int roll;
    unsigned char maths;
    unsigned char science;
};

int total(struct Student s) {
    return s.maths + s.science;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    struct Student best;
    for (int i = 0; i < n; i++) {
        int roll, maths, science;
        if (scanf("%d %d %d", &roll, &maths, &science) != 3) return 0;
        struct Student s;
        s.roll = roll;
        s.maths = maths;
        s.science = science;
        printf("%d %d\n", s.roll, total(s));
        if (i == 0 || total(s) > total(best)) best = s;
    }
    printf("%d\n", best.roll);
    return 0;
}
