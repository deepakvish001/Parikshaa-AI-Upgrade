import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    a = data[1:]
    good = 0
    for start in range(n):
        drawers = {(0, 0)}
        for note in a[start:]:
            after = set()
            for f, h in drawers:
                if note == 50:
                    after.add((f + 1, h))
                elif note == 100:
                    if f >= 1:
                        after.add((f - 1, h + 1))
                else:
                    if h >= 1 and f >= 1:
                        after.add((f - 1, h - 1))
                    if f >= 3:
                        after.add((f - 3, h))
            if not after:
                break
            drawers = after
            good += 1
    print(good)


main()
