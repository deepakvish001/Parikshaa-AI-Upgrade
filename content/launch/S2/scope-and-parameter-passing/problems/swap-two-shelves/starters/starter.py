import sys


def swap_at(a, i, j):
    # Exchange the counts in box i and box j (0-based) of the caller's list a.
    # Return nothing.
    # TODO: your code here
    pass


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    q = int(data[1 + n])
    pos = 2 + n
    for _ in range(q):
        i, j = int(data[pos]), int(data[pos + 1])
        pos += 2
        swap_at(a, i - 1, j - 1)
    sys.stdout.write(" ".join(map(str, a)) + "\n")


main()
