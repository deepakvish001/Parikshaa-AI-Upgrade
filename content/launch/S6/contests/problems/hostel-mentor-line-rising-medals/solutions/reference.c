#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* medals[i] and mentor[i] belong to student i, for i = 1..n. Writes the length and the students. */
void rising_line(int n, const int* medals, const int* mentor, int* top, int* students) {
    int* line = (int*)calloc(n + 1, sizeof(int));
    *top = 0;
    *students = 0;
    for (int i = 1; i <= n; i++) {
        line[i] = 1;
        if (i > 1 && medals[i] > medals[mentor[i]]) line[i] = line[mentor[i]] + 1;
        if (line[i] > *top) {
            *top = line[i];
            *students = 0;
        }
        if (line[i] == *top) (*students)++;
    }
    free(line);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* medals = (int*)calloc(n + 1, sizeof(int));
    int* mentor = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &medals[i]);
    for (int i = 2; i <= n; i++) scanf("%d", &mentor[i]);
    int top, students;
    rising_line(n, medals, mentor, &top, &students);
    printf("%d %d\n", top, students);
    return 0;
}
