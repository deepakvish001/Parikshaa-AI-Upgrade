#include <stdio.h>

/* Check from the top band down. Each check needs only the lower edge, because
   a mark that reaches it is already below every band above. >= keeps the edge inside. */
char grade_of(int marks) {
    if (marks >= 90) return 'A';
    if (marks >= 75) return 'B';
    if (marks >= 60) return 'C';
    if (marks >= 40) return 'D';
    return 'F';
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
