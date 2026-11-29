#include <stdio.h>

/* Return the grade letter for these marks: 'A', 'B', 'C', 'D' or 'F'. */
char grade_of(int marks) {
    /* TODO: your code here */
    return '?';
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int marks;
        scanf("%d", &marks);
        printf("%c\n", grade_of(marks));
    }
    return 0;
}
