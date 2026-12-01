#include <stdio.h>

/* Keep the text as a doubly linked list in an array pool (ch[k], prv[k], nxt[k]).
   Sentinels at both ends make every case the same. cur is the node just left of the cursor. */
#define MAXN 200005
static char ch[MAXN];
static int prv[MAXN], nxt[MAXN];
static int cur = 0;

/* Type the letter c at the cursor; the cursor ends up right after it. */
void insert_char(char c) {
    /* TODO: your code here */
}

/* Delete the letter left of the cursor, if there is one. */
void backspace(void) {
    /* TODO: your code here */
}

void move_left(void) {
    /* TODO: your code here */
}

void move_right(void) {
    /* TODO: your code here */
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
