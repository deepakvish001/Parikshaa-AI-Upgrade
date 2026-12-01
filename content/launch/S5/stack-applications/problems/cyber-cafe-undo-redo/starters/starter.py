import sys

# Every function must be O(1) (amortised): undo and redo of a long delete must not move every letter.


def type_char(c):
    # Add the letter c at the end of the text. This is an edit: it clears the redo list.
    # TODO: your code here
    pass


def delete_last(k):
    # Delete the last k letters (all of them if the text is shorter). If the text is empty, do nothing.
    # TODO: your code here
    pass


def undo():
    # Undo the newest edit that is not undone yet (if any).
    # TODO: your code here
    pass


def redo():
    # Redo the newest undone edit (if any).
    # TODO: your code here
    pass


def char_at(p):
    # Return the p-th letter of the text (from 1), or "-" if the text is shorter than p.
    # TODO: your code here
    return "-"


def main():
    # read the input, solve, print
    pass


main()
