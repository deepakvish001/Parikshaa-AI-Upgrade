#include <stdio.h>
#include <string.h>

/* An action is a number: 0..6 = that many runs, 7 = a wicket. */
#define OUT 7
static int score = 0, wk = 0;

/* A new ball: do action a. It can be undone later. */
void new_action(int a) {
    /* TODO: your code here */
}

/* Take back the newest action still in effect, if there is one. */
void undo(void) {
    /* TODO: your code here */
}

/* Do again the newest undone action, if there is one. */
void redo(void) {
    /* TODO: your code here */
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
