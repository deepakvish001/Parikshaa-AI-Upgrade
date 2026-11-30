import sys


def swap_at(a, i, j):
    # i and j are box numbers (0-based). a is the caller's list, so both changes reach it.
    temp = a[i]  # viz: keep
    a[i] = a[j]
    a[j] = temp  # viz: swap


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
