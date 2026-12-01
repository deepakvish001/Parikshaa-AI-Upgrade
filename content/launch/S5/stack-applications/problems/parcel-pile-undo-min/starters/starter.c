#include <stdio.h>

/* Keep the pile as a stack, plus a stack of changes that can still be undone.
   Every function must be O(1): do not scan the pile. */

/* Put a parcel of weight w on top, and remember the change. */
void push_parcel(int w) {
    /* TODO: your code here */
}

/* Take the top parcel off, and remember the change. On an empty pile do nothing. */
void pop_parcel(void) {
    /* TODO: your code here */
}

/* Cancel the newest change not undone yet. Return '+' or '-' (what was undone), or 0 if none. */
char undo_last(void) {
    /* TODO: your code here */
    return 0;
}

/* Return the lightest weight in the pile, or -1 if the pile is empty. */
int lightest(void) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
