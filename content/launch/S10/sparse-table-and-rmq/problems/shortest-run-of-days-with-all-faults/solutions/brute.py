import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q, x = data[0], data[1], data[2]
    a = data[3:3 + n]
    bits = [b for b in range(30) if x >> b & 1]
    at = 3 + n
    for _ in range(q):
        l, r = data[at], data[at + 1]
        at += 2
        last = dict.fromkeys(bits, -1)
        best = -1
        for i in range(l - 1, r):
            for b in bits:
                if a[i] >> b & 1:
                    last[b] = i
            start = min(last.values())
            if start >= 0 and (best < 0 or i - start + 1 < best):
                best = i - start + 1
        print(best)


main()
