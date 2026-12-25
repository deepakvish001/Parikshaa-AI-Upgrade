import sys


def main():
    data = sys.stdin.read().split()
    n, p, d, T = map(int, data[:4])
    kinds = data[4:4 + p]
    now = set(range(d + 1))
    at = 4 + p
    for _ in range(n):
        a, b, k = map(int, data[at:at + 3])
        at += 3
        doors = kinds[k - 1]
        after = set()
        for x in now:
            for y in (x + a, x + b):
                while y <= T and doors[y % len(doors)] == "X":
                    y += 1
                if y <= T:
                    after.add(y)
        now = after
    print(len(now))


main()
