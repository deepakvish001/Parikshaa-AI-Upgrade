import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q, b = data[:3]
    kit = data[3:3 + n]
    rest = data[3 + n:]
    for j in range(q):
        t, x, y = rest[3 * j:3 * j + 3]
        if t == 1:
            kit[x - 1] = y
            continue
        seen = [-1] * b
        best = 10**9
        for i in range(x - 1, y):
            m = kit[i]
            for k in range(b):
                if m >> k & 1:
                    seen[k] = i
            low = min(seen)
            if low >= 0 and i - low + 1 < best:
                best = i - low + 1
        print(best if best < 10**9 else -1)


main()
