import sys

# Keep the pile as a stack, plus a stack of changes that can still be undone.
# Every function must be O(1): do not scan the pile.


def push_parcel(w):
    # Put a parcel of weight w on top, and remember the change.
    # TODO: your code here
    pass


def pop_parcel():
    # Take the top parcel off, and remember the change. On an empty pile do nothing.
    # TODO: your code here
    pass


def undo_last():
    # Cancel the newest change not undone yet. Return "push" or "pop" (what was undone), or "" if none.
    # TODO: your code here
    return ""


def lightest():
    # Return the lightest weight in the pile, or -1 if the pile is empty.
    # TODO: your code here
    return 0


def main():
    # read the input, solve, print
    pass


main()
