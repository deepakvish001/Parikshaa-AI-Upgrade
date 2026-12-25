import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, start, x = data[0], data[1], data[2]
    val = data[3:3 + n]
    after = data[3 + n:3 + 2 * n]
    ring = []
    node = start
    for _ in range(n):
        ring.append(val[node - 1])
        node = after[node - 1]
    for at in range(1, n + 1):
        new = ring[:at] + [x] + ring[at:]
        drops = sum(1 for a, b in zip(new, new[1:] + new[:1]) if a > b)
        if drops <= 1:
            print(*new)
            return


main()
