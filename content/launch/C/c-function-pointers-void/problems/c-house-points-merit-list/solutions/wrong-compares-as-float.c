#include <stdio.h>
#include <stdlib.h>

struct Student {
    int roll;
    int points;
};

int byPoints(const void *a, const void *b) {
    const struct Student *x = a;
    const struct Student *y = b;
    if ((float)x->points != (float)y->points) return (float)x->points > (float)y->points ? -1 : 1;
    return (x->roll > y->roll) - (x->roll < y->roll);
}

int main(void) {
    static struct Student s[20005];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d %d", &s[i].roll, &s[i].points);
    qsort(s, (size_t)n, sizeof s[0], byPoints);
    for (int i = 0; i < n; i++) printf("%d %d\n", s[i].roll, s[i].points);
    return 0;
}
