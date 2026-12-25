import sys


def main():
    sys.setrecursionlimit(10000)
    data = sys.stdin.read().split()
    s, m = int(data[0]), int(data[1])
    parts = [None] + [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(s)]
    words = data[2 + 2 * s:]
    tail, total = "", 0
    keep = max(len(w) for w in words)

    def sing(i):
        nonlocal tail, total
        x, y = parts[i]
        if x == "0":
            tail = (tail + y)[-keep:]
            for w in words:
                if tail.endswith(w):
                    total += 1
        else:
            sing(int(x))
            sing(int(y))

    sing(s)
    print(total % 1000000007)


main()
