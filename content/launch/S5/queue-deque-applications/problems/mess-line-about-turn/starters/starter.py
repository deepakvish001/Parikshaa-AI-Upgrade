import sys

# Suggested state: a ring a of cap slots (cap = q is enough), the physical front slot head, size people,
# and rev = True when the line has turned round an odd number of times.
cap = 1
a = []
head = 0
size = 0
rev = False


def join_front(x):
    # Student x joins at the end the counter is serving now.
    # TODO: your code here
    pass


def join_back(x):
    # Student x joins at the far end of the line.
    # TODO: your code here
    pass


def leave_front():
    # The student at the front is served and leaves: return them, or -1 if the line is empty.
    # TODO: your code here
    return -1


def leave_back():
    # The student at the far end leaves: return them, or -1 if the line is empty.
    # TODO: your code here
    return -1


def about_turn():
    # The counter moves to the other end of the line: the front becomes the back. Must be O(1).
    # TODO: your code here
    pass


def person_at(i):
    # Return the i-th student from the front, or -1 if fewer than i are in the line.
    # TODO: your code here
    return -1


def main():
    # read the input, solve, print
    pass


main()
