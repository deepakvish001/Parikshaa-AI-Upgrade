#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int rows_, cols_, row_at, col_at, facing_now, cleaned_count;
static long long calls_, call_limit;
static char grid_[52][52];
static char cleaned_[52][52];
static const int DR[4] = {-1, 0, 1, 0};
static const int DC[4] = {0, 1, 0, -1};

static void used_call(void) {
    if (++calls_ > call_limit) {
        printf("Too many questions\n");
        exit(0);
    }
}

int robot_move(void) {
    used_call();
    int a = row_at + DR[facing_now], b = col_at + DC[facing_now];
    if (a < 0 || a >= rows_ || b < 0 || b >= cols_ || grid_[a][b] != '.') return 0;
    row_at = a;
    col_at = b;
    return 1;
}

void robot_turn_left(void) {
    used_call();
    facing_now = (facing_now + 3) % 4;
}

void robot_turn_right(void) {
    used_call();
    facing_now = (facing_now + 1) % 4;
}

void robot_clean(void) {
    used_call();
    if (!cleaned_[row_at][col_at]) {
        cleaned_[row_at][col_at] = 1;
        cleaned_count++;
    }
}

static char seen_[201][201];

static void visit(int r, int c, int facing) {
    seen_[r + 100][c + 100] = 1;
    robot_clean();
    for (int k = 0; k < 4; k++) {
        int nr = r + DR[facing], nc = c + DC[facing];
        if (!seen_[nr + 100][nc + 100] && robot_move()) {
            visit(nr, nc, facing);
            robot_turn_left();
            robot_turn_left();
            robot_move();
            robot_turn_left();
            robot_turn_left();
        }
        robot_turn_right();
        facing = (facing + 1) % 4;
    }
}

/* Use only robot_move, robot_turn_left, robot_turn_right and robot_clean. */
void clean_room(void) {
    visit(0, 0, 0);
}

int main(void) {
    if (scanf("%d %d %d %d %d", &rows_, &cols_, &row_at, &col_at, &facing_now) != 5) return 0;
    row_at--;
    col_at--;
    for (int i = 0; i < rows_; i++)
        if (scanf("%51s", grid_[i]) != 1) return 0;
    int home_row = row_at, home_col = col_at, home_facing = facing_now;
    call_limit = 20LL * rows_ * cols_ + 20;
    clean_room();
    int home = row_at == home_row && col_at == home_col && facing_now == home_facing;
    printf("%d %s\n", cleaned_count, home ? "YES" : "NO");
    return 0;
}
