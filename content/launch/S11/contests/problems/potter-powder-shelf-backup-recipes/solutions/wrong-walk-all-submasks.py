import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    have = [0] * (1 << m)
    for c in data[2:]:
        have[c] += 1
    total = 0
    for shelf in range(1, 1 << m):
        once = twice = 0
        sub = shelf
        while sub:
            if have[sub]:
                twice |= once & sub
                once |= sub
                if have[sub] > 1:
                    twice |= sub
            sub = (sub - 1) & shelf
        total += twice == shelf
    print(total)


main()
