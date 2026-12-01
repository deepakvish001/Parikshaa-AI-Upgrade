import sys

# Suggested state: an array train with room on both sides, the coaches in train[head..tail-1],
# and at = the index of every attached coach.
train = []
head = 0
tail = 0
at = {}


def attach_front(x):
    # Attach coach x next to the engine.
    # TODO: your code here
    pass


def attach_back(x):
    # Attach coach x at the back of the train.
    # TODO: your code here
    pass


def detach_front():
    # Remove the coach next to the engine and return its number, or -1 if the train is empty.
    # TODO: your code here
    return -1


def detach_back():
    # Remove the last coach and return its number, or -1 if the train is empty.
    # TODO: your code here
    return -1


def position_of(x):
    # Return the position of coach x counted from the engine (1 = next to the engine), or -1 if it is not attached.
    # TODO: your code here
    return -1


def main():
    # read the input, solve, print
    pass


main()
