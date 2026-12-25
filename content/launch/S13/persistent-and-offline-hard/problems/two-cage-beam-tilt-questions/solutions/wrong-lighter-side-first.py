import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q, k = data[:3]
    w = data[3:3 + n]
    at = 3 + n
    out = []
    for _ in range(q):
        l, r, x = data[at:at + 3]
        at += 3
        safe = True
        for i in range(l - 1, r):
            x = min(x - w[i], x + w[i], key=abs)
            if abs(x) > k:
                safe = False
                break
        out.append(abs(x) if safe else -1)
    print("\n".join(map(str, out)))


main()
