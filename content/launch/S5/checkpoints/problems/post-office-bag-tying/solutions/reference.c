#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Fill pile with the grades, bottom to top, and return how many there are. */
int tie_bags(int n, const int* grades, int* pile) {
    int size = 0;
    for (int i = 0; i < n; i++) {
        int grade = grades[i];
        while (size > 0 && pile[size - 1] == grade) {
            size--;
            grade++;
        }
        pile[size++] = grade;
    }
    return size;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* grades = (int*)malloc(n * sizeof(int));
    int* pile = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &grades[i]);
    int size = tie_bags(n, grades, pile);
    printf("%d\n", size);
    for (int i = 0; i < size; i++) printf("%s%d", i ? " " : "", pile[i]);
    printf("\n");
    free(grades);
    free(pile);
    return 0;
}
