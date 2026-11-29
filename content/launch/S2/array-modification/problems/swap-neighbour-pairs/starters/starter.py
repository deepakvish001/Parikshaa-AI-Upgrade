import sys


def swap_neighbour_pairs(a):
    # Swap boxes 0 and 1, then 2 and 3, and so on, in the list a itself.
    # With an odd length the last box stays. main prints a after the call. Return nothing.
    # TODO: your code here
    pass


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(v) for v in data[1:1 + n]]
    swap_neighbour_pairs(a)
    sys.stdout.write(" ".join(map(str, a)) + "\n")


main()
