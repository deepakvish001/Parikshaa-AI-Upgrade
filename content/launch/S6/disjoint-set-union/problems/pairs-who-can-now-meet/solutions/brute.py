import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    club = list(range(n))
    for i in range(m):
        a, b = int(data[2 + 2 * i]) - 1, int(data[3 + 2 * i]) - 1
        old, new = club[b], club[a]
        club = [new if c == old else c for c in club]
        members = [0] * n
        for c in club:
            members[c] += 1
        print(sum(s * (s - 1) // 2 for s in members))


main()
