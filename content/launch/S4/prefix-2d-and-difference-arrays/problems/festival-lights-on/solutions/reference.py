import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    # d counts flips: d[l] += 1, d[r + 1] -= 1. n + 2 boxes, because r + 1 can be n + 1.
    d = [0] * (n + 2)
    pos = 2
    for _ in range(m):
        l, r = int(data[pos]), int(data[pos + 1])
        pos += 2
        d[l] += 1
        d[r + 1] -= 1  # viz: flip
    # run = how many switches cover bulb i. An odd count leaves the bulb on.
    on = 0
    run = 0
    for i in range(1, n + 1):
        run += d[i]
        lit = run % 2
        on += lit  # viz: bulb
    sys.stdout.write(f"{on}\n")


main()
