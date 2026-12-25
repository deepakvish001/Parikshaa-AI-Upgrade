import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, d = data[:2]
    boats = sorted(zip(data[2::2], data[3::2]), key=lambda b: b[0] / b[1])
    best = None
    for side in range(-1, n):
        clock = total = 0
        for i, (t, w) in enumerate(boats):
            if i == side:
                total += w * (t + d)
            else:
                clock += t
                total += w * clock
        if best is None or total < best:
            best = total
    print(best)


main()
