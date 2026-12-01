import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    words = data[1:1 + n]
    # TODO: put the anagrams together, sort each shelf, sort the shelves by their first word,
    # then print the number of shelves and 1 line per shelf.
    out = []
    sys.stdout.write("\n".join(out) + "\n")


main()
