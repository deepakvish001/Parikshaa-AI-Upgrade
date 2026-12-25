import sys


def meeting_office(up, a, b):
    # up[i] is the office above office i, or 0; up is indexed 1..n. Return the first shared office, or 0.
    x, y = up[a], up[b]
    while x != y:
        x, y = up[x] if x else up[b], up[y] if y else up[a]
    return x


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    up = [0] + [int(x) for x in data[2:n + 2]]
    for k in range(q):
        print(meeting_office(up, int(data[n + 2 + 2 * k]), int(data[n + 3 + 2 * k])))


main()
