#include <stdio.h>

typedef struct {
    int roll;
    int marks;
    int absent;
} Student;

static int before(Student x, Student y) {
    if (x.marks != y.marks) return x.marks > y.marks;
    if (x.absent != y.absent) return x.absent < y.absent;
    return x.roll < y.roll;
}

void make_merit_list(Student a[], int n) {
    for (int i = 1; i < n; i++) {
        int key = a[i].marks;
        int j = i - 1;
        while (j >= 0 && key > a[j].marks) {
            a[j + 1].marks = a[j].marks;
            j--;
        }
        a[j + 1].marks = key;
    }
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
