import sys
from math import gcd

# Suggested state: a queue made of two stacks.
# in-stack: inv and in_g (gcd of everything on it); out-stack: outv and outg (outg[i] = gcd of outv[0..i]).
inv = []
in_g = 0
outv = []
outg = []


def push_batch(x):
    # A batch of x rotis joins the back of the line.
    # TODO: your code here
    pass


def pop_batch():
    # Remove the oldest batch and return its size, or -1 if the line is empty.
    # TODO: your code here
    return -1


def line_gcd():
    # Return the gcd of all batches in the line, or 0 if the line is empty.
    # TODO: your code here
    return 0


def main():
    # read the input, solve, print
    pass


main()
