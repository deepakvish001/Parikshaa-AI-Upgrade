import sys


def main():
    data = sys.stdin.read().split()
    codes = data[1:]
    best = (0, 0)
    for d in range(1, max(len(c) for c in codes) + 1):
        seen = {c[:d] for c in codes if len(c) >= d}
        if len(seen) > best[1]:
            best = (d, len(seen))
    print(*best)


main()
