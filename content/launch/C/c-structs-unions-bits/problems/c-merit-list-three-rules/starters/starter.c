#include <stdio.h>

typedef struct {
    int roll;
    int marks;
    int absent;
} Student;

/* Write void make_merit_list(Student a[], int n) */
void make_merit_list(Student a[], int n) {
}

int main(void) {
    static Student a[1000];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++)
        if (scanf("%d %d %d", &a[i].roll, &a[i].marks, &a[i].absent) != 3) return 0;
    make_merit_list(a, n);
    for (int i = 0; i < n; i++) printf("%d %d %d\n", a[i].roll, a[i].marks, a[i].absent);
    return 0;
}
