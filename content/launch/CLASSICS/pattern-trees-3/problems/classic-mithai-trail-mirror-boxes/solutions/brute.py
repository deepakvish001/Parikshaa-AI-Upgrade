import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    digit = [0] + [int(x) for x in data[1:n + 1]]
    up = [0, 0] + [int(x) for x in data[n + 1:]]
    has_next = set(up[2:])
    total = 0
    for box in range(1, n + 1):
        if box in has_next:
            continue
        seen = [0] * 10
        at = box
        while at:
            seen[digit[at]] += 1
            at = up[at]
        if sum(c % 2 for c in seen) <= 1:
            total += 1
    print(total)


main()
