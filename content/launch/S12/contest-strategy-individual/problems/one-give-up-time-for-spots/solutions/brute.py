import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, limit = data[:2]
    need = data[2:]
    best = (0, 0, 0)
    for c in sorted(set(need)):
        minute = count = last = 0
        for t in need:
            minute += min(t, c)
            if minute > limit:
                break
            if t <= c:
                count += 1
                last = minute
        if count > best[0] or (count == best[0] and count and last < best[1]):
            best = (count, last, c)
    print(*best)


main()
