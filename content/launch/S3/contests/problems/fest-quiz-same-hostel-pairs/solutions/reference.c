#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int hostel, branch; } Student;
static int cmp_student(const void* x, const void* y) {
    const Student* a = x;
    const Student* b = y;
    if (a->hostel != b->hostel) return a->hostel - b->hostel;
    return a->branch - b->branch;
}
/* hostel[i] and branch[i] belong to student i. */
long long quiz_pairs(int n, const int* hostel, const int* branch) {
    Student* s = (Student*)malloc(n * sizeof(Student));
    for (int i = 0; i < n; i++) {
        s[i].hostel = hostel[i];
        s[i].branch = branch[i];
    }
    qsort(s, n, sizeof(Student), cmp_student);
    long long total = 0;
    int first = 0, same = 0;
    for (int i = 0; i < n; i++) {
        if (s[i].hostel != s[first].hostel) first = same = i;
        else if (s[i].branch != s[same].branch) same = i;
        total += same - first;
    }
    free(s);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* hostel = (int*)malloc(n * sizeof(int));
    int* branch = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++)
        if (scanf("%d %d", &hostel[i], &branch[i]) != 2) return 0;
    printf("%lld\n", quiz_pairs(n, hostel, branch));
    free(hostel);
    free(branch);
    return 0;
}
