import sys


def main():
    data = sys.stdin.read().split()
    a = [int(x) for x in data[1:]]
    n = len(a)

    def rest(i):
        if i == n:
            return 0
        best = None
        for size in (2, 3):
            if i + size > n:
                continue
            tail = rest(i + size)
            if tail is None:
                continue
            room = a[i:i + size]
            total = max(room) - min(room) + tail
            if best is None or total < best:
                best = total
        return best

    answer = rest(0)
    print(-1 if answer is None else answer)


main()
