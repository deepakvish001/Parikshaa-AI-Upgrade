#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int branch, id; } Student;

static int by_branch(const void* a, const void* b) {
    const Student* x = a;
    const Student* y = b;
    return (x->branch > y->branch) - (x->branch < y->branch);
}

/* write the bench (from 1) of student i to bench[i] */
void seat_benches(int n, int k, const int* branch, int* bench) {
    Student* order = (Student*)malloc(n * sizeof(Student));
    for (int i = 0; i < n; i++) order[i] = (Student){branch[i], i};
    qsort(order, n, sizeof(Student), by_branch);
    int biggest = 0, run = 0;
    for (int p = 0; p < n; p++) {
        run = (p > 0 && order[p].branch == order[p - 1].branch) ? run + 1 : 1;
        if (run > biggest) biggest = run;
    }
    int b = (n + k - 1) / k;
    if (biggest > b) b = biggest;
    for (int p = 0; p < n; p++) bench[order[p].id] = p % b + 1;
    free(order);
}

int main(void) {
    static int branch[100005], bench[100005];
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &branch[i]);
    seat_benches(n, k, branch, bench);
    int b = 0;
    for (int i = 0; i < n; i++) if (bench[i] > b) b = bench[i];
    printf("%d\n", b);
    for (int i = 0; i < n; i++) printf("%d%c", bench[i], i + 1 < n ? ' ' : '\n');
    return 0;
}
