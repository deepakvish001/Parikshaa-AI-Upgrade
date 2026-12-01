import sys


def letters_to_delete(a, b):
    # Return the fewest letters to delete in total (some from a, some from b) so that what is
    # left of a and what is left of b are anagrams of each other.
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        a = data[1 + 2 * k].decode()
        b = data[2 + 2 * k].decode()
        out.append(str(letters_to_delete(a, b)))
    sys.stdout.write("\n".join(out) + "\n")


main()
