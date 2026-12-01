#include <stdio.h>

/* Every function must be O(1) (amortised): undo and redo of a long delete must not move every letter. */

/* Add the letter c at the end of the text. This is an edit: it clears the redo list. */
void type_char(char c) {
    /* TODO: your code here */
}

/* Delete the last k letters (all of them if the text is shorter). If the text is empty, do nothing. */
void delete_last(long long k) {
    /* TODO: your code here */
}

/* Undo the newest edit that is not undone yet (if any). */
void undo(void) {
    /* TODO: your code here */
}

/* Redo the newest undone edit (if any). */
void redo(void) {
    /* TODO: your code here */
}

/* Return the p-th letter of the text (from 1), or '-' if the text is shorter than p. */
char char_at(long long p) {
    /* TODO: your code here */
    return '-';
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
