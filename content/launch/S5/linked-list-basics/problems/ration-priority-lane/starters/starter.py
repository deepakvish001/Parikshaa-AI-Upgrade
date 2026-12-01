import sys

# val[i] and nxt[i] are the card number and the next node of node i; node 0 is null.
# head is the person at the counter, tail the last person in the line (0 when the line is empty).


def join(val, nxt, head, tail, v):
    # Add card v at the end of the line. Return the new (head, tail).
    # TODO: your code here
    return head, tail


def vip(val, nxt, head, tail, v):
    # Add card v at the front of the line. Return the new (head, tail).
    # TODO: your code here
    return head, tail


def serve(val, nxt, head, tail):
    # Remove the first person. Return the new head, the new tail and the card served (0 if the line is empty).
    # TODO: your code here
    return head, tail, 0


def main():
    # read the input, solve, print
    pass


main()
