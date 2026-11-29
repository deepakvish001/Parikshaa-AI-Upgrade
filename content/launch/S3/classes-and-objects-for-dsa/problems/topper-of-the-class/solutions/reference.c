#include <stdio.h>
#include <string.h>

/* A plain struct; copying it with = copies the name array too. */
typedef struct {
    char name[11];
    int marks;
} Student;

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    Student best, s;
    if (scanf("%10s %d", best.name, &best.marks) != 2) return 0;
    for (int i = 1; i < n; i++) {
        if (scanf("%10s %d", s.name, &s.marks) != 2) return 0;
        if (s.marks > best.marks) best = s;   /* strict: the earlier student wins a tie */
    }
    printf("%s\n", best.name);
    return 0;
}
