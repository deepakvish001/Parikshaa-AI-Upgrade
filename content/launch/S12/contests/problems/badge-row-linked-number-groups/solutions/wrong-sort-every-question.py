import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    badge = data[2:n + 2]
    for i in range(q):
        l, r = data[n + 2 + 2 * i], data[n + 3 + 2 * i]
        values = sorted(set(badge[l - 1:r]))
        score = length = 0
        previous = None
        for v in values:
            if previous is not None and v == previous + 1:
                length += 1
            else:
                score += length * length
                length = 1
            previous = v
        print(score + length * length)


main()
