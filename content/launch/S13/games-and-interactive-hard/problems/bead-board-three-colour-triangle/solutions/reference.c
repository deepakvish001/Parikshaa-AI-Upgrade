#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int board_size, asked = 0;
char board[605][605];

/* the colour of the bead in row r, column c */
char ask(int r, int c) {
    if (asked == 3 * board_size + 10) {
        printf("Too many questions\n");
        exit(0);
    }
    asked++;
    return board[r - 1][c - 1];
}

int side;
char seen[605][605];

char colour(int r, int c) {
    if (!seen[r][c]) seen[r][c] = ask(r, c);
    return seen[r][c];
}

/* is the number of red-green threads on this straight line odd? */
int doors(int r1, int c1, int r2, int c2) {
    if (r1 == 1 && r2 == 1) return colour(r1, c1) != colour(r2, c2);
    if ((r1 == side && r2 == side) || (c1 == 1 && c2 == 1) || (c1 == side && c2 == side)) return 0;
    int odd = 0;
    while (r1 != r2 || c1 != c2) {
        char now = colour(r1, c1);
        if (r1 < r2) r1++;
        else c1++;
        char then = colour(r1, c1);
        if (now != then && now != 'B' && then != 'B') odd ^= 1;
    }
    return odd;
}

/* a part is top, left, bottom, right */
int odd_rim(const int* p) {
    return doors(p[0], p[1], p[0], p[3]) ^ doors(p[2], p[1], p[2], p[3]) ^ doors(p[0], p[1], p[2], p[1]) ^
           doors(p[0], p[3], p[2], p[3]);
}

/* Write r, c and t to answer. Call ask(r, c) at most 3n + 10 times. */
void find_triangle(int n, int* answer) {
    side = n;
    int part[4] = {1, 1, n, n};
    while (part[2] - part[0] > 1 || part[3] - part[1] > 1) {
        int one[4], two[4];
        memcpy(one, part, sizeof part);
        memcpy(two, part, sizeof part);
        if (part[3] - part[1] >= part[2] - part[0]) one[3] = two[1] = (part[1] + part[3]) / 2;
        else one[2] = two[0] = (part[0] + part[2]) / 2;
        memcpy(part, odd_rim(one) ? one : two, sizeof part);
    }
    int r = part[0], c = part[1];
    char x = colour(r, c), y = colour(r, c + 1), z = colour(r + 1, c + 1);
    answer[0] = r;
    answer[1] = c;
    answer[2] = x != y && y != z && x != z ? 1 : 2;
}

int main(void) {
    int answer[3];
    if (scanf("%d", &board_size) != 1) return 0;
    for (int i = 0; i < board_size; i++)
        if (scanf("%604s", board[i]) != 1) return 0;
    find_triangle(board_size, answer);
    printf("%d %d %d\n", answer[0], answer[1], answer[2]);
    return 0;
}
