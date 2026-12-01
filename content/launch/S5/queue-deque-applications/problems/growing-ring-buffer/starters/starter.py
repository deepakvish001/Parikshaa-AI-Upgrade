import sys

# The ring: slots (size cap), front = slot of the oldest item, count = items stored. None marks a free slot.
slots = []
cap = 0
front = 0
count = 0
copies = 0  # items copied by all the growths so far


def grow():
    # Make a ring twice as big and copy the items in queue order into slots 0..count-1; front becomes 0.
    # TODO: your code here
    pass


def push_item(x):
    # Add x at the rear. If the ring is full, grow it first.
    # TODO: your code here
    pass


def pop_item():
    # Remove the oldest item, free its slot and return it, or return -1 if the ring is empty.
    # TODO: your code here
    return -1


def main():
    # read the input, solve, print
    pass


main()
