#include <stdio.h>
#include <string.h>

/* An action is a number: 0..6 = that many runs, 7 = a wicket. */
#define OUT 7
static int score = 0, wk = 0;
/* Two stacks on arrays: undo_st[0..uz-1] can be undone, redo_st[0..rz-1] can be redone. */
static int undo_st[50000], redo_st[50000];
static int uz = 0, rz = 0;

/* Do the action (sign = 1) or reverse it (sign = -1). */
void apply_action(int a, int sign) {
    if (a == OUT) wk += sign;
    else score += sign * a;
}

void new_action(int a) {
    apply_action(a, 1);
    undo_st[uz++] = a;
    rz = 0;
}

void undo(void) {
    if (uz == 0) return;
    int a = undo_st[--uz];
    apply_action(a, -1);
    redo_st[rz++] = a;
}

void redo(void) {
    if (rz == 0) return;
    int a = redo_st[--rz];
    apply_action(a, 1);
    undo_st[uz++] = a;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    char cmd[8];
    while (q--) {
        scanf("%7s", cmd);
        if (strcmp(cmd, "run") == 0) {
            int x;
            scanf("%d", &x);
            new_action(x);
        } else if (strcmp(cmd, "out") == 0) {
            new_action(OUT);
        } else if (strcmp(cmd, "undo") == 0) {
            undo();
        } else {
            redo();
        }
        printf("%d/%d\n", score, wk);
    }
    return 0;
}
