#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the people seated and writes the families seated. */
int seat_guests(int A, int B, int n, const int* s, int* families) {
    static int fam[151][151];
    for (int a = 0; a <= A; a++)
        for (int b = 0; b <= B; b++) fam[a][b] = 1000000;
    fam[0][0] = 0;
    for (int i = 0; i < n; i++) {
        int x = s[i];
        for (int a = A; a >= 0; a--)
            for (int b = B; b >= 0; b--) {
                if (a >= x && fam[a - x][b] + 1 < fam[a][b]) fam[a][b] = fam[a - x][b] + 1;
                if (b >= x && fam[a][b - x] + 1 < fam[a][b]) fam[a][b] = fam[a][b - x] + 1;
            }
    }
    int people = 0, count = 0;
    for (int a = 0; a <= A; a++)
        for (int b = 0; b <= B; b++)
            if (fam[a][b] < 1000000 && (a + b > people || (a + b == people && fam[a][b] < count)))
                people = a + b, count = fam[a][b];
    *families = count;
    return people;
}

int main(void) {
    static int s[100];
    int n, A, B;
    if (scanf("%d %d %d", &n, &A, &B) != 3) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &s[i]);
    int families;
    int people = seat_guests(A, B, n, s, &families);
    printf("%d %d\n", people, families);
    return 0;
}
