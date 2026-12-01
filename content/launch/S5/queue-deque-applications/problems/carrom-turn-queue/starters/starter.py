import sys
from collections import deque

# Suggested state: a queue of tickets (player, stamp), and stamp[x] = the stamp of x's current ticket (0 if x is not in line).
line = deque()
stamp = {}
clock = 0


def join_player(x):
    # Player x joins at the back of the turn order.
    # TODO: your code here
    pass


def leave_player(x):
    # Player x leaves the line (x is in the line). Must not search the line.
    # TODO: your code here
    pass


def take_turn():
    # The front player plays one turn and goes to the back. Return them, or -1 if the line is empty.
    # TODO: your code here
    return -1


def next_player():
    # Return the player whose turn is next, or -1 if the line is empty.
    # TODO: your code here
    return -1


def main():
    # read the input, solve, print
    pass


main()
